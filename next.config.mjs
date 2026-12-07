/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    agentUpgrade: "security",
  },
  reactStrictMode: true,
};

export default nextConfig;
