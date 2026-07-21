import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",
  images: {
    unoptimized: true, // GitHub Pages tidak mendukung optimasi gambar server-side Next.js
  },
  basePath: "/bengkel",
};

export default nextConfig;
