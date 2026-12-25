import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PostHog goes through /ingest on this site, so ad blockers don't drop it (lib/analytics.ts).
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  // PostHog's endpoints end in a slash; don't redirect them.
  skipTrailingSlashRedirect: true,
  // The link preview cards read these files at request time (lib/og.tsx).
  outputFileTracingIncludes: {
    "/dish/**": ["./assets/fonts/**/*", "./public/logo.png"],
    "/vendor/**": ["./assets/fonts/**/*", "./public/logo.png"],
  },
};

export default nextConfig;
