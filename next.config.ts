import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryName = "CyberSec-Enterprise-Frontend";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGitHubPages ? {
    basePath: `/${repositoryName}`,
    assetPrefix: `/${repositoryName}/`,
  } : {}),
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
