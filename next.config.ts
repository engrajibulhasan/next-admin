import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // Enable static exports
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '/**',
      },
    ],
    unoptimized: true, // Required for static export with remote images
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable Turbopack features that aren't compatible
  // The build will use webpack instead
};

export default nextConfig;
