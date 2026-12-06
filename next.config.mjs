/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages (user site: https://madhavan-vkm.github.io/ — no basePath needed)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
