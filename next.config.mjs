/** @type {import('next').NextConfig} */
const isExport = process.env.EXPORT === "1";
const isStandalone = process.env.STANDALONE === "1";
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['*'],
  ...(isExport ? { output: "export", trailingSlash: false } : {}),
  ...(isStandalone ? { output: "standalone" } : {}),
};
export default nextConfig;
