import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,

  async redirects() {
    return [
      {
        source: "/",          // when user visits root
        destination: "/en/home", // redirect target
        permanent: true,      // 308 redirect
      },
    ];
  },
};

export default nextConfig;
