import type { NextConfig } from 'next';

const marketingPages = [
  'about',
  'contact',
  'faq',
  'pricing',
  'privacy-policy',
  'refund-policy',
  'resources',
  'services',
  'terms',
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  async rewrites() {
    return {
      beforeFiles: marketingPages.map((page) => ({
        source: `/${page}/:path*`,
        destination: `/${page}/index.html`,
      })),
    };
  },
};

export default nextConfig;
