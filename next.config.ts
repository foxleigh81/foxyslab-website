import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";
import { REMOTE_IMAGE_PATTERNS } from "./lib/image-hosts";
import { DEVICE_SIZES, IMAGE_SIZES } from "./lib/image-sizes.mjs";
import { shortLinkRedirects } from "./lib/short-links";

const nextConfig: NextConfig = {
  // CI validates the site with fixtures but does not ship an image, so copying
  // the entire standalone tree only consumes CI disk and adds no coverage.
  output:
    process.env.CI === "1" &&
    process.env.YOUTUBE_TEST_FIXTURES === "1" &&
    !process.env.VERCEL
      ? undefined
      : "standalone",
  poweredByHeader: false,
  images: {
    // No on-request resizing: Vercel's optimiser returned HTTP 402 for every
    // uncached size once its monthly allowance ran out. The loader points
    // each image at a file that already exists; see lib/image-sizes.mjs.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Only widths that scripts/generate-image-sizes.mjs has generated.
    imageSizes: IMAGE_SIZES,
    deviceSizes: DEVICE_SIZES,
    // Unused by the custom loader, but kept so the default loader would
    // still work if it's ever switched back. The same hosts must be in the
    // CSP's img-src, since browsers now fetch them directly.
    remotePatterns: REMOTE_IMAGE_PATTERNS,
  },
  eslint: {
    dirs: ["app", "components", "lib", "hooks"],
  },
  async redirects() {
    return [
      {
        source: "/resources/smart-home-server-stuff",
        destination: "/resources/foxys-smart-home",
        statusCode: 301,
      },
      // Root-level permalinks (/discord, /youtube, ...) from lib/short-links.ts
      ...shortLinkRedirects(),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; img-src 'self' https://i.ytimg.com https://img.youtube.com https://cdn.fourthwall.com https://imgproxy.fourthwall.dev https://www.googletagmanager.com data:; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://browser.sentry-cdn.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https://www.youtube.com https://www.googleapis.com https://storefront-api.fourthwall.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.ingest.de.sentry.io; worker-src 'self' blob:; frame-src https://www.youtube-nocookie.com; media-src 'self';",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: process.env.SENTRY_ORG,

  project: process.env.SENTRY_PROJECT,

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
