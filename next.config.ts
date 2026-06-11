import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so a stray lockfile elsewhere (e.g. ~/pnpm-lock.yaml)
  // doesn't cause Next to misdetect the project root.
  turbopack: {
    root: __dirname,
  },
  // 목업 hero의 샘플 사진(Unsplash)을 next/image로 불러오기 위한 허용 도메인.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
