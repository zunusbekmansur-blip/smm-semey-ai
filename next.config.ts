import type { NextConfig } from "next";

// Подпапка сайта. Нужна только на GitHub Pages: /smm-semey-ai
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Готовый статический сайт в папке out: сервер не нужен
  output: "export",
  trailingSlash: true,
  basePath,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // На Netlify картинки сжимает и уменьшает Netlify Image CDN
    NEXT_PUBLIC_NETLIFY_IMAGES: process.env.NETLIFY === "true" ? "1" : "",
  },
};

export default nextConfig;
