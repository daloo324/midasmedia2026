import type { MetadataRoute } from "next";

// Built once as a plain file, so it works on the static (FTP) host.
export const dynamic = "force-static";

// Tells search engines they can visit every page, and where the sitemap is.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://midasmedia.co.bw/sitemap.xml",
  };
}
