import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/calorie-calculator',
        destination: '/weight-loss-calculator',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
