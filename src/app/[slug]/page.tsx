import Link from "next/link";
import { pages } from "@/config/pages";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map(slug => ({ slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params; const p = pages[slug];
  return { title: p.title, description: p.lead, alternates: { canonical: `/${slug}/` } }; }
export default async function Page({ params }: P) { const p = pages[(await params).slug];
  return <section><h1>{p.title}</h1><p>{p.lead}</p><ul className="chain">{p.items.map(([t,d]) => <li key={t}><h2>{t}</h2><p>{d}</p></li>)}</ul>
    {p.cta && <Link className="btn" href="/contact/">Send an enquiry</Link>}</section>; }
