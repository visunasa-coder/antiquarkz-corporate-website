import { projects } from "@/config/projects";
export const metadata = { title: "Products and projects", description: "MOLIDOCK, LYRA, Gmail AI Search and HCCSO: current work and its status.", alternates: { canonical: "/projects/" } };
export default function Page() { return <><section><h1>Products and projects</h1><p>None of these is a released commercial product.</p></section>
  {projects.map(p => <section key={p.id} id={p.id}><h2>{p.name}</h2><small>{p.status}</small><p>{p.overview}</p><dl>
    {([["Problem",p.problem],["Intended capabilities",p.capabilities],["Technology direction",p.technology],["Future direction",p.future]]).map(([a,b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>)}</>; }
