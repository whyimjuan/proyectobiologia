import type { NextConfig } from "next";

// Exportación estática: `npm run build` genera la carpeta `out/`,
// que se publica tal cual en Cloudflare Pages (sin servidor ni base de datos).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
