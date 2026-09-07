import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/calorie-calculator',
        destination: '/weight-loss-calculator',
        permanent: true,
      },
      // Ensure non-www → www canonical redirect (belt-and-suspenders with Vercel)
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'caloriepuls.com',
          },
        ],
        destination: 'https://www.caloriepuls.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
