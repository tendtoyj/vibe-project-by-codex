import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so a stray lockfile elsewhere (e.g. ~/pnpm-lock.yaml)
  // doesn't cause Next to misdetect the project root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
