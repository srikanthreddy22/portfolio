/** @type {import('next').NextConfig} */
// GitHub Pages serves this project from /portfolio, while Vercel and local
// builds serve from the domain root. Remove the /portfolio fallback if the
// GitHub repository is renamed to srikanthreddy22.github.io.
const isGitHubPagesBuild =
  process.env.GITHUB_ACTIONS === "true" && process.env.VERCEL !== "1";

const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isGitHubPagesBuild ? "/portfolio" : "");

const nextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
};

export default nextConfig;
