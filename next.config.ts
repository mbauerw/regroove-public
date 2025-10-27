/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Enable if you need any experimental features
  },
  images: {
    domains: ['i.scdn.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mosaic.scdn.co',
      },
    ],
  },
  async rewrites() {
    return [];
  },
};

module.exports = nextConfig;
