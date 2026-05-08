import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",
  basePath: "/my-portfolios",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
