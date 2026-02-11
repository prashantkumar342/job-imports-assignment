import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  allowedDevOrigins: ["http://localhost:3000", "http://192.168.179.222:3000", "http://localhost:5000"],
  images: {
    remotePatterns: [new URL("https://assets.example.com/account123/**")],
  },
};

export default nextConfig;
