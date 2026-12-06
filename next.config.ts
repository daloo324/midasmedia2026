import type { NextConfig } from "next";

// The live site (midasmedia.co.bw, Hostinger) is plain files, so the site is
// exported as static HTML into the `out` folder and uploaded over FTP.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
