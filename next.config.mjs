/** @type {import('next').NextConfig} */
const isExport = process.env.EXPORT === "1";
const isStandalone = process.env.STANDALONE === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['*'],
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  ...(isExport ? { output: "export", trailingSlash: false } : {}),
  ...(isStandalone ? { output: "standalone" } : {}),
};
export default nextConfig;
