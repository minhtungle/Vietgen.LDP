/** @type {import('next').NextConfig} */
const nextConfig = {
  // Xuất site tĩnh (thư mục `out/`) để deploy lên Netlify / GitHub Pages như trước.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
