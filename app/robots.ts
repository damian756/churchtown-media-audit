import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Every crawler may read every page (Damian, 7 Dec 2026: "let everything in, its a small static so its np"), search
 * engines and AI crawlers alike. Only the page-view endpoint is kept out: it is not a page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
