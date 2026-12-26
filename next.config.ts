import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";
const repoBase = "/sheerhair-redesign";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isPages ? repoBase : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? repoBase : "",
  },
  images: {
    unoptimized: true,
  },
  devIndicators: false,
};

export default nextConfig;
