import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",          // when the user visits /
        destination: "/en/home", // send them here
        permanent: false,     // true = 308 permanent, false = 307 temporary
      },
    ];
  },
};

export default nextConfig;
