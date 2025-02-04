/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    distDir: 'out',
    images: {
      unoptimized: true, // GitHub Pages does not support Next.js image optimization
    },
    basePath: '/JooE-74', // Replace with your GitHub repo name
    assetPrefix: '/JooE-74/',
  };
  
  module.exports = nextConfig;
  