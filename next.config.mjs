/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // genera la carpeta out/ (Cloudflare Pages, GitHub Pages, etc.)
  images: { unoptimized: true },
};

export default nextConfig;
