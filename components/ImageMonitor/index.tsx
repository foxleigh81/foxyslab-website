"use client";

import * as Sentry from "@sentry/nextjs";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { originalPath } from "@/lib/image-sizes.mjs";

/**
 * Reports dead images to Sentry from real visitors' browsers.
 *
 * Two failure modes, both seen on this site:
 * - **Failed:** the request errored (404, 402, decode failure, blocked). The
 *   browser fires an `error` event on the <img>.
 * - **Stalled:** the request never finishes. No event fires at all, so each
 *   image is timed from when it should start loading, and reported once it
 *   has been loading for `STALL_TIMEOUT_MS`. A stuck variant did exactly this
 *   to the homepage backdrop, and it was invisible until the E2E suite
 *   started timing out.
 *
 * Each image gets its own Sentry issue, fingerprinted by the original image
 * rather than the size a device happened to pick, so a new dead image raises
 * a new issue (and Sentry's new-issue alert) while repeats are counted
 * against it.
 *
 * Visitors who are offline are ignored: their images fail for reasons that
 * have nothing to do with the site. Hidden tabs still report failures, since
 * images load in the background too, but don't count towards a stall.
 *
 * Renders nothing. Lives in the root layout; it reads no cookies, so it
 * doesn't opt any route out of static rendering.
 */

/** How long an image may be loading before it counts as stalled. */
export const STALL_TIMEOUT_MS = 30_000;

/** How often images are checked for stalls and missed failures. */
export const CHECK_INTERVAL_MS = 5_000;

/** Caps reports per page view, so one broken template can't flood Sentry. */
const MAX_REPORTS_PER_PAGE = 10;

type Failure = "failed" | "stalled";

function imageUrl(img: HTMLImageElement): string {
  return img.currentSrc || img.getAttribute("src") || "";
}

/** `/vi/<id>/…` or `/vi_webp/<id>/…`, at any of YouTube's thumbnail sizes. */
const YOUTUBE_THUMBNAIL = /^\/vi(?:_webp)?\/([\w-]+)\//;
const YOUTUBE_HOSTS = new Set(["i.ytimg.com", "img.youtube.com"]);

/**
 * The image as authored, whichever size of it was loaded: a pre-sized local
 * copy maps back to its source, and a YouTube thumbnail to its video.
 */
function describe(url: string) {
  const parsed = new URL(url, window.location.href);
  const youtube = YOUTUBE_HOSTS.has(parsed.host)
    ? YOUTUBE_THUMBNAIL.exec(parsed.pathname)
    : null;
  const source =
    parsed.origin === window.location.origin
      ? originalPath(parsed.pathname)
      : youtube
        ? `i.ytimg.com/vi/${youtube[1]}`
        : `${parsed.host}${parsed.pathname}`;
  return { source, host: parsed.host };
}

/**
 * `complete` with no pixels means the load finished without an image: it
 * failed before this component mounted (server-rendered images can fail
 * before hydration, when no listener is attached yet). SVGs without
 * intrinsic dimensions also report zero, so they rely on the error event.
 */
function looksBroken(img: HTMLImageElement): boolean {
  const url = imageUrl(img);
  return (
    url !== "" &&
    img.complete &&
    img.naturalWidth === 0 &&
    !/\.svg($|\?)/i.test(url)
  );
}

/** Lazy images don't start until they're near the viewport, so only those count. */
function shouldHaveLoaded(img: HTMLImageElement): boolean {
  if (img.loading !== "lazy") return true;
  const rect = img.getBoundingClientRect();
  return (
    rect.bottom > 0 &&
    rect.top < window.innerHeight &&
    rect.right > 0 &&
    rect.left < window.innerWidth
  );
}

export function ImageMonitor() {
  const pathname = usePathname();

  useEffect(() => {
    const reported = new Set<string>();

    const report = (failure: Failure, img: HTMLImageElement) => {
      const url = imageUrl(img);
      if (!url || !navigator.onLine) return;
      if (reported.size >= MAX_REPORTS_PER_PAGE) return;
      const key = `${failure}:${url}`;
      if (reported.has(key)) return;
      reported.add(key);

      const { source, host } = describe(url);
      Sentry.captureMessage(
        failure === "failed"
          ? `Image failed to load: ${source}`
          : `Image stalled: ${source}`,
        {
          level: failure === "failed" ? "error" : "warning",
          fingerprint: [`image-${failure}`, source],
          tags: {
            "image.failure": failure,
            "image.host": host,
          },
          extra: {
            url,
            page: window.location.pathname,
            alt: img.alt,
            stallTimeoutMs:
              failure === "stalled" ? STALL_TIMEOUT_MS : undefined,
          },
        }
      );
    };

    // Image errors don't bubble, so listen in the capture phase.
    const onError = (event: Event) => {
      if (event.target instanceof HTMLImageElement) {
        report("failed", event.target);
      }
    };
    window.addEventListener("error", onError, true);

    // When each loading image became due, keyed by element. Rebuilt on every
    // check, so images that finish, leave the page or scroll out of range
    // drop out. A changed URL (a different srcset pick) starts a new clock.
    let loadingSince = new Map<
      HTMLImageElement,
      { url: string; since: number }
    >();

    const check = () => {
      // In a hidden tab or offline, loading pauses for reasons that have
      // nothing to do with the site, so clocks restart when that ends.
      const canStall = !document.hidden && navigator.onLine;
      const now = Date.now();
      const next = new Map<HTMLImageElement, { url: string; since: number }>();

      for (const img of document.querySelectorAll("img")) {
        // Catches failures that happened before mount, before hydration
        // attached the listener.
        if (looksBroken(img)) {
          report("failed", img);
          continue;
        }
        const url = imageUrl(img);
        if (!canStall || !url || img.complete || !shouldHaveLoaded(img)) {
          continue;
        }
        const tracked = loadingSince.get(img);
        const since = tracked?.url === url ? tracked.since : now;
        next.set(img, { url, since });
        if (now - since >= STALL_TIMEOUT_MS) report("stalled", img);
      }
      loadingSince = next;
    };

    // Browsers can suspend timers entirely in the background (iOS does when
    // switching apps), so no check may run while hidden to notice it. Restart
    // every clock whenever visibility or connectivity changes, or the page
    // comes back from the back/forward cache, rather than relying on that.
    const restartClocks = () => {
      loadingSince = new Map();
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) restartClocks();
    };
    document.addEventListener("visibilitychange", restartClocks);
    window.addEventListener("online", restartClocks);
    window.addEventListener("offline", restartClocks);
    window.addEventListener("pageshow", onPageShow);

    check();
    const interval = window.setInterval(check, CHECK_INTERVAL_MS);

    return () => {
      window.removeEventListener("error", onError, true);
      document.removeEventListener("visibilitychange", restartClocks);
      window.removeEventListener("online", restartClocks);
      window.removeEventListener("offline", restartClocks);
      window.removeEventListener("pageshow", onPageShow);
      window.clearInterval(interval);
    };
    // Re-run on client-side navigation: each page view gets its own check.
  }, [pathname]);

  return null;
}
