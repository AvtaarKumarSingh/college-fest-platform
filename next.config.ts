import type { NextConfig } from "next";
import "./src/lib/env-check";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
