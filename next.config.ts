import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Remove experimental.typedRoutes for Turbopack compatibility
  // Remove i18n config as it's not supported in App Router

  // Enable trailing slashes for better locale routing
  trailingSlash: false,

  // Configure redirects for locale handling
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en/home",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
