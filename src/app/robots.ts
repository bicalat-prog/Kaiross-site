import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/** Tant que NEXT_PUBLIC_SITE_INDEXABLE n’est pas "true", le site n’est pas indexable. */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
