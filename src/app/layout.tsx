import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/space-grotesk"; import "@fontsource-variable/inter"; import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Header from "@/components/Header";
import { company, nav, siteUrl } from "@/config/company";
const live = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: company.name, template: `%s | ${company.name}` }, description: company.position,
  robots: { index: live, follow: live }, openGraph: { siteName: company.name, type: "website", images: "/brand/logo-landscape.png" }, twitter: { card: "summary_large_image" }, icons: { icon: "/brand/mark.png" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="light" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}" }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: company.name, email: company.email, url: siteUrl }) }} />
    <a className="skip" href="#main">Skip to content</a><Header /><main id="main" className="wrap">{children}</main>
    <footer className="wrap"><p><b>{company.name}</b><br />{company.tagline}<br />{company.status}<br /><a href={`mailto:${company.email}`}>{company.email}</a></p>
      <p className="links">{[...nav, ["privacy-policy","Privacy"], ["terms","Terms"]].map(([h,l]) => <Link key={h} href={`/${h}/`}>{l}</Link>)}</p></footer>
  </body></html>;
}
