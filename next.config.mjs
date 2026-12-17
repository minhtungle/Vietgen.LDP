/** @type {import('next').NextConfig} */
const nextConfig = {
  // Xuất site tĩnh (thư mục `out/`) để deploy lên Netlify / GitHub Pages như trước.
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  sassOptions: {
    // Bootstrap 4 / theme cũ vẫn dùng @import & các hàm Sass toàn cục.
    silenceDeprecations: ["import", "global-builtin", "color-functions"],
    quietDeps: true,
  },
};

export default nextConfig;
