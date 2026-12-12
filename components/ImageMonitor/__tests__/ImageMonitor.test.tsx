import { render } from "@testing-library/react";
import * as Sentry from "@sentry/nextjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CHECK_INTERVAL_MS, ImageMonitor, STALL_TIMEOUT_MS } from "../index";

vi.mock("@sentry/nextjs", () => ({ captureMessage: vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const captureMessage = vi.mocked(Sentry.captureMessage);

/** happy-dom never loads images, so set the load state by hand. */
function addImage(
  src: string,
  state: { complete: boolean; naturalWidth: number },
  loading?: "lazy"
): HTMLImageElement {
  const img = document.createElement("img");
  img.setAttribute("src", src);
  img.alt = "test image";
  if (loading) img.setAttribute("loading", loading);
  Object.defineProperty(img, "complete", { get: () => state.complete });
  Object.defineProperty(img, "naturalWidth", { get: () => state.naturalWidth });
  document.body.appendChild(img);
  return img;
}

/** Overrides a read-only browser flag on one object, for one test. */
function stubFlag(target: object, name: string, value: () => boolean) {
  Object.defineProperty(target, name, { configurable: true, get: value });
}

describe("ImageMonitor", () => {
  let online = true;
  let hidden = false;

  beforeEach(() => {
    vi.useFakeTimers();
    captureMessage.mockClear();
    online = true;
    hidden = false;
    stubFlag(navigator, "onLine", () => online);
    stubFlag(document, "hidden", () => hidden);
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.replaceChildren();
    // Drop the own-property stubs, exposing the real getters again.
    Reflect.deleteProperty(navigator, "onLine");
    Reflect.deleteProperty(document, "hidden");
  });

  it("reports an image that errors after mount, fingerprinted by its source image", () => {
    render(<ImageMonitor />);
    const img = addImage("/_sized/images/blog/post/hero.webp-1200.webp", {
      complete: false,
      naturalWidth: 0,
    });

    img.dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledTimes(1);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image failed to load: /images/blog/post/hero.webp",
      expect.objectContaining({
        level: "error",
        fingerprint: ["image-failed", "/images/blog/post/hero.webp"],
        extra: expect.objectContaining({
          url: expect.stringContaining("hero.webp-1200.webp"),
        }),
      })
    );
  });

  it("groups every size of one image into the same issue", () => {
    render(<ImageMonitor />);
    for (const src of [
      "/_sized/images/blog/post/hero.webp-640.webp",
      "/_sized/images/blog/post/hero.webp-1920.webp",
      "https://i.ytimg.com/vi_webp/abc-123/mqdefault.webp",
      "https://i.ytimg.com/vi_webp/abc-123/maxresdefault.webp",
      "https://img.youtube.com/vi/abc-123/hqdefault.jpg",
    ]) {
      addImage(src, { complete: false, naturalWidth: 0 }).dispatchEvent(
        new Event("error")
      );
    }

    const fingerprints = new Set(
      captureMessage.mock.calls.map(([, ctx]) =>
        JSON.stringify((ctx as { fingerprint: string[] }).fingerprint)
      )
    );
    expect([...fingerprints].sort()).toEqual([
      JSON.stringify(["image-failed", "/images/blog/post/hero.webp"]),
      JSON.stringify(["image-failed", "i.ytimg.com/vi/abc-123"]),
    ]);
  });

  it("reports an image that had already failed before it mounted", () => {
    addImage("/images/missing.webp", { complete: true, naturalWidth: 0 });

    render(<ImageMonitor />);

    expect(captureMessage).toHaveBeenCalledWith(
      "Image failed to load: /images/missing.webp",
      expect.objectContaining({ level: "error" })
    );
  });

  it("reports an image still loading after the stall timeout", () => {
    addImage("/images/hangs.webp", { complete: false, naturalWidth: 0 });
    render(<ImageMonitor />);

    vi.advanceTimersByTime(STALL_TIMEOUT_MS - 1);
    expect(captureMessage).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image stalled: /images/hangs.webp",
      expect.objectContaining({
        level: "warning",
        fingerprint: ["image-stalled", "/images/hangs.webp"],
      })
    );
  });

  it("times a lazy image from when it scrolls into view, not from page load", () => {
    const rect = { top: 5000, bottom: 5200, left: 0, right: 100 };
    const img = addImage(
      "/images/lazy.webp",
      { complete: false, naturalWidth: 0 },
      "lazy"
    );
    img.getBoundingClientRect = () => rect as DOMRect;
    render(<ImageMonitor />);

    // Scrolled into view well after the page opened.
    vi.advanceTimersByTime(STALL_TIMEOUT_MS - CHECK_INTERVAL_MS);
    rect.top = 100;
    rect.bottom = 300;
    vi.advanceTimersByTime(CHECK_INTERVAL_MS);

    // A page-age timer would report it now; it has only just started loading.
    vi.advanceTimersByTime(STALL_TIMEOUT_MS - 1);
    expect(captureMessage).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image stalled: /images/lazy.webp",
      expect.anything()
    );
  });

  it("checks images added after the first 30 seconds", () => {
    render(<ImageMonitor />);
    vi.advanceTimersByTime(STALL_TIMEOUT_MS * 2);
    addImage("/images/late-hang.webp", { complete: false, naturalWidth: 0 });

    vi.advanceTimersByTime(STALL_TIMEOUT_MS + CHECK_INTERVAL_MS);

    expect(captureMessage).toHaveBeenCalledWith(
      "Image stalled: /images/late-hang.webp",
      expect.anything()
    );
  });

  it("doesn't count time in a hidden tab towards a stall, and resumes after", () => {
    addImage("/images/hangs.webp", { complete: false, naturalWidth: 0 });
    render(<ImageMonitor />);

    hidden = true;
    vi.advanceTimersByTime(STALL_TIMEOUT_MS * 2);
    expect(captureMessage).not.toHaveBeenCalled();

    hidden = false;
    vi.advanceTimersByTime(STALL_TIMEOUT_MS + CHECK_INTERVAL_MS);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image stalled: /images/hangs.webp",
      expect.anything()
    );
  });

  it("restarts stall clocks when the tab returns, even if no check ran while hidden", () => {
    // Simulates a browser that suspended timers in the background: the tab
    // was hidden and shown again between two checks, so no check saw it.
    addImage("/images/hangs.webp", { complete: false, naturalWidth: 0 });
    render(<ImageMonitor />);
    vi.advanceTimersByTime(STALL_TIMEOUT_MS - CHECK_INTERVAL_MS);

    document.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(CHECK_INTERVAL_MS);
    expect(captureMessage).not.toHaveBeenCalled();

    vi.advanceTimersByTime(STALL_TIMEOUT_MS);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image stalled: /images/hangs.webp",
      expect.anything()
    );
  });

  it("restarts stall clocks when the connection comes back", () => {
    addImage("/images/hangs.webp", { complete: false, naturalWidth: 0 });
    render(<ImageMonitor />);
    vi.advanceTimersByTime(STALL_TIMEOUT_MS - CHECK_INTERVAL_MS);

    window.dispatchEvent(new Event("online"));
    vi.advanceTimersByTime(CHECK_INTERVAL_MS);

    expect(captureMessage).not.toHaveBeenCalled();
  });

  it("still reports failures in a hidden tab, since images load there too", () => {
    hidden = true;
    render(<ImageMonitor />);
    addImage("/images/missing.webp", {
      complete: false,
      naturalWidth: 0,
    }).dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledTimes(1);
  });

  it("reports nothing while the visitor is offline", () => {
    online = false;
    addImage("/images/already-failed.webp", {
      complete: true,
      naturalWidth: 0,
    });
    render(<ImageMonitor />);
    addImage("/images/errors.webp", {
      complete: false,
      naturalWidth: 0,
    }).dispatchEvent(new Event("error"));
    addImage("/images/hangs.webp", { complete: false, naturalWidth: 0 });

    vi.advanceTimersByTime(STALL_TIMEOUT_MS * 2);

    expect(captureMessage).not.toHaveBeenCalled();
  });

  it("ignores lazy images that haven't been scrolled near", () => {
    const img = addImage(
      "/images/below-fold.webp",
      { complete: false, naturalWidth: 0 },
      "lazy"
    );
    img.getBoundingClientRect = () =>
      ({ top: 5000, bottom: 5200, left: 0, right: 100 }) as DOMRect;
    render(<ImageMonitor />);

    vi.advanceTimersByTime(STALL_TIMEOUT_MS);

    expect(captureMessage).not.toHaveBeenCalled();
  });

  it("does not report images that loaded", () => {
    addImage("/images/fine.webp", { complete: true, naturalWidth: 800 });
    render(<ImageMonitor />);

    vi.advanceTimersByTime(STALL_TIMEOUT_MS);

    expect(captureMessage).not.toHaveBeenCalled();
  });

  it("reports each image once, however many times it errors", () => {
    render(<ImageMonitor />);
    const img = addImage("/images/flaky.webp", {
      complete: false,
      naturalWidth: 0,
    });

    img.dispatchEvent(new Event("error"));
    img.dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledTimes(1);
  });

  it("keeps the host for external images", () => {
    render(<ImageMonitor />);
    const img = addImage("https://cdn.fourthwall.com/shop/tee.jpg", {
      complete: false,
      naturalWidth: 0,
    });

    img.dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledWith(
      "Image failed to load: cdn.fourthwall.com/shop/tee.jpg",
      expect.objectContaining({
        tags: expect.objectContaining({ "image.host": "cdn.fourthwall.com" }),
      })
    );
  });

  it("stops listening when unmounted", () => {
    const { unmount } = render(<ImageMonitor />);
    unmount();
    const img = addImage("/images/late.webp", {
      complete: false,
      naturalWidth: 0,
    });

    img.dispatchEvent(new Event("error"));
    vi.advanceTimersByTime(STALL_TIMEOUT_MS);

    expect(captureMessage).not.toHaveBeenCalled();
  });
});
