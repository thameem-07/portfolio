import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || (isGitHubPages ? "/portfolio" : "");

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        images: {
          unoptimized: true,
        },
        trailingSlash: true,
      }
    : {}),
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
