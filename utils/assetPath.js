/**
 * Prefixes a public asset path with the configured Next.js basePath
 * (e.g. "/portfolio" in production GitHub Pages builds).
 */
export function assetPath(path) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${path}`;
}
