import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Autobahn is nginx and cannot rewrite /o-nama to o-nama.html.
  // Folders with index.html are served as-is.
  trailingSlash: true,
  images: {
    // Static hosting has no Next.js image optimizer.
    unoptimized: true,
  },
};

export default nextConfig;
