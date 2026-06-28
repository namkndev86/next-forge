/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/ui", "@repo/config", "@repo/core"],
  reactStrictMode: true,
};

export default nextConfig;
