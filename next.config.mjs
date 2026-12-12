/** @type {import('next').NextConfig} */
// Remove basePath and assetPrefix if this repository is renamed to
// srikanthreddy22.github.io.
const githubPagesBasePath =
  process.env.NODE_ENV === "production" ? "/portfolio" : undefined;

const nextConfig = {
  output: "export",
  basePath: githubPagesBasePath,
  assetPrefix: githubPagesBasePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: githubPagesBasePath || "",
  },
  reactStrictMode: true,
};

export default nextConfig;
