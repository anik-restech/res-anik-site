/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // static HTML export, deployed on Cloudflare Pages
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
