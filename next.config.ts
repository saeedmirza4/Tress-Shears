import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // Build to static HTML/CSS/JS
  basePath: "/Tress-Shears", // GitHub Pages serves at /repo-name
  trailingSlash: true,     // Required for static routing on Pages
  images: {
    unoptimized: true,     // GitHub Pages has no image-optimization server
  },
};

export default nextConfig;
