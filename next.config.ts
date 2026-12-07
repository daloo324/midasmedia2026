import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS files to /out,
// which the GitHub workflow uploads to the Hostinger host over FTP.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
