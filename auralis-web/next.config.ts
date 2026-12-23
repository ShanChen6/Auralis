import type { NextConfig } from "next";

const API_URL = (process.env.API_URL ?? "http://localhost:4000/api").replace(/\/$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Phông chữ và tranh dùng để vẽ ảnh chia sẻ (src/lib/og.tsx) được đọc lúc chạy
  outputFileTracingIncludes: { "/**": ["./assets/**/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Trình duyệt gọi API qua cùng domain với web → cookie đăng nhập là first-party
  async rewrites() {
    return [{ source: "/backend/:path*", destination: `${API_URL}/:path*` }];
  },
};

export default nextConfig;
