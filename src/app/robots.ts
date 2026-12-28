import { siteUrl } from "@/config/company";
export const dynamic = "force-static";
export default () => process.env.NEXT_PUBLIC_SITE_URL ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
