import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* A stray package-lock.json in the parent folder makes Next pick website/ as the root
     and watch both sites, which hits the OS file-watch limit. Pin it to this project. */
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
