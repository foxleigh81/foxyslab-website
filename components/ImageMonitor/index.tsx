"use client";

import * as Sentry from "@sentry/nextjs";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Reports dead images to Sentry from real visitors' browsers.
 *
 * Two failure modes, both seen on this site:
 * - **Failed:** the request errored (404, decode failure, blocked). The
 *   browser fires an `error` event on the <img>.
 * - **Stalled:** the request never finishes. No event fires at all, so these
 *   are found by checking for images still loading long after the page
 *   opened. A stuck `/_next/image` variant did exactly this to the homepage
 *   backdrop, and it was invisible until the E2E suite started timing out.
 *
 * Each image gets its own Sentry issue, fingerprinted by the original image
 * rather than the resized variant, so a new dead image raises a new issue
 * (and Sentry's new-issue alert) while repeats are counted against it.
 *
 * Renders nothing. Lives in the root layout; it reads no cookies, so it
 * doesn't opt any route out of static rendering.
 */

/** How long an image may still be loading before it counts as stalled. */
export const STALL_TIMEOUT_MS = 30_000;

/** Caps reports per page view, so one broken template can't flood Sentry. */
const MAX_REPORTS_PER_PAGE = 10;

type Failure = "failed" | "stalled";

function imageUrl(img: HTMLImageElement): string {
  return img.currentSrc || img.getAttribute("src") || "";
}

/** The image as authored: the `url` param of a `/_next/image` request, else the URL itself. */
function describe(url: string) {
  const parsed = new URL(url, window.location.href);
  const optimised =
    parsed.origin === window.location.origin &&
    parsed.pathname === "/_next/image";
  const source = optimised
    ? (parsed.searchParams.get("url") ?? parsed.pathname)
    : parsed.origin === window.location.origin
      ? parsed.pathname
      : `${parsed.host}${parsed.pathname}`;
  return {
    source,
    host: parsed.host,
    optimised,
    width: optimised ? parsed.searchParams.get("w") : null,
  };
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
      if (!url || reported.size >= MAX_REPORTS_PER_PAGE) return;
      const key = `${failure}:${url}`;
      if (reported.has(key)) return;
      reported.add(key);

      const { source, host, optimised, width } = describe(url);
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
            "image.optimised": String(optimised),
          },
          extra: {
            url,
            page: window.location.pathname,
            width,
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

    for (const img of document.querySelectorAll("img")) {
      if (looksBroken(img)) report("failed", img);
    }

    const stallTimer = window.setTimeout(() => {
      // A hidden tab or a dropped connection stalls images for reasons that
      // have nothing to do with the site.
      if (document.hidden || !navigator.onLine) return;
      for (const img of document.querySelectorAll("img")) {
        if (looksBroken(img)) {
          report("failed", img);
        } else if (imageUrl(img) && !img.complete && shouldHaveLoaded(img)) {
          report("stalled", img);
        }
      }
    }, STALL_TIMEOUT_MS);

    return () => {
      window.removeEventListener("error", onError, true);
      window.clearTimeout(stallTimer);
    };
    // Re-run on client-side navigation: each page view gets its own check.
  }, [pathname]);

  return null;
}
