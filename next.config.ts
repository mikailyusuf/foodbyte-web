import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The link preview cards read these files at request time (lib/og.tsx).
  outputFileTracingIncludes: {
    "/dish/**": ["./assets/fonts/**/*", "./public/logo.png"],
    "/vendor/**": ["./assets/fonts/**/*", "./public/logo.png"],
  },
};

export default nextConfig;
