import { live, origin } from "@/lib/seo";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: live ? origin + "/sitemap.xml" : undefined,
  };
}
