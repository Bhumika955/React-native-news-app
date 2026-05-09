/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'i.gnews.io' },
      { protocol: 'https', hostname: '*.gnews.io' },
      { protocol: 'https', hostname: '*.googleapis.com' },
      // Add any domains your API returns images from
      { protocol: 'https', hostname: '**' },
    ],
  },
};

module.exports = nextConfig;