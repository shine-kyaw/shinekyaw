import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/shinekyaw",
  assetPrefix: "/shinekyaw",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
