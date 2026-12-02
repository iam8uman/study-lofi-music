/** @type {import('next').NextConfig} */
const nextConfig = {
    // Static export for Cloudflare Workers static assets.
    output: 'export',
    images: {
        unoptimized: true,
        domains: [
          "i.giphy.com",
        ],
      },
};

export default nextConfig;
