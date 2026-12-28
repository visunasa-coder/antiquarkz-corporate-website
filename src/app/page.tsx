import Link from "next/link";
import Playground from "@/components/Playground";
import { company } from "@/config/company";
import { pages } from "@/config/pages";
import { projects } from "@/config/projects";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return <>
    <section className="hero"><div><h1>Where code and molecules become friends</h1><p>{company.position}</p>
      <Link className="btn" href="/projects/">See our projects</Link></div>
      <Playground /></section>
    <section><h2>{company.tagline}</h2><p>{pages.about.lead}</p><Link href="/about/">About the venture</Link></section>
    <section><h2>Technology domains</h2><ul className="chain">{pages.technologies.items.map(([t,d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
    <section><h2>Projects in the making</h2><div className="grid">{projects.map(p => <Link className="card" key={p.id} href={`/projects/#${p.id}`}><h3>{p.name}</h3><small>{p.status}</small><p>{p.overview}</p></Link>)}</div></section>
    <section><h2>Research and innovation</h2><p>{pages.research.lead} Our work starts with testable questions and prototypes.</p><Link href="/research/">How we research</Link></section>
    <section><h2>Collaborate with us</h2><p>{pages.collaborations.lead}</p><Link href="/collaborations/">Ways to collaborate</Link></section>
    <section><h2>Start a conversation</h2><Link className="btn" href="/contact/">Contact us</Link></section>
  </>;
}
