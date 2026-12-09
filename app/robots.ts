import type { MetadataRoute } from "next"
import { SITE_URL, IS_STAGING } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  // Staging stays crawlable on purpose: a crawler blocked here never sees
  // the noindex meta tag / X-Robots-Tag header and may index bare URLs.
  if (IS_STAGING) {
    return { rules: { userAgent: "*", allow: "/" } }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
