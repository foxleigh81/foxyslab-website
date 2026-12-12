import { render } from "@testing-library/react";
import * as Sentry from "@sentry/nextjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ImageMonitor, STALL_TIMEOUT_MS } from "../index";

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

describe("ImageMonitor", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    captureMessage.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.replaceChildren();
  });

  it("reports an image that errors after mount, fingerprinted by its source image", () => {
    render(<ImageMonitor />);
    const img = addImage(
      "/_next/image?url=%2Fimages%2Fbackdrop.webp&w=1200&q=75",
      {
        complete: false,
        naturalWidth: 0,
      }
    );

    img.dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledTimes(1);
    expect(captureMessage).toHaveBeenCalledWith(
      "Image failed to load: /images/backdrop.webp",
      expect.objectContaining({
        level: "error",
        fingerprint: ["image-failed", "/images/backdrop.webp"],
        tags: expect.objectContaining({ "image.optimised": "true" }),
        extra: expect.objectContaining({ width: "1200" }),
      })
    );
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
    const img = addImage("https://i.ytimg.com/vi/abc/hqdefault.jpg", {
      complete: false,
      naturalWidth: 0,
    });

    img.dispatchEvent(new Event("error"));

    expect(captureMessage).toHaveBeenCalledWith(
      "Image failed to load: i.ytimg.com/vi/abc/hqdefault.jpg",
      expect.objectContaining({
        tags: expect.objectContaining({ "image.host": "i.ytimg.com" }),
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
