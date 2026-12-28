import { nav, siteUrl } from "@/config/company";
export const dynamic = "force-static";
export default () => ["", ...nav.map(n => n[0] + "/"), "privacy-policy/", "terms/"].map(p => ({ url: `${siteUrl}/${p}` }));
