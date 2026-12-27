import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Готовый статический сайт в папке out: сервер не нужен
  output: "export",
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  env: {
    // На Netlify картинки сжимает и уменьшает Netlify Image CDN
    NEXT_PUBLIC_NETLIFY_IMAGES: process.env.NETLIFY === "true" ? "1" : "",
  },
};

export default nextConfig;
