import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produce a self-contained server bundle for a light Docker image.
  output: "standalone",
  // Keep the native pg driver out of the bundle so it loads at runtime.
  serverExternalPackages: ["pg"],
};

export default nextConfig;
