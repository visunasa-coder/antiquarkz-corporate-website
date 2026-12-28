"use client";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/config/company";
export default function Header() {
  const [open, setOpen] = useState(false);
  const theme = () => { const t = document.documentElement.dataset.theme === "light" ? "dark" : "light"; document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch {} };
  return <header><div className="wrap bar">
    <Link href="/" className="chip" onClick={() => setOpen(false)}><img src="/brand/logo-landscape.png" alt="Antiquarkz Catenations home" /></Link>
    <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
    <nav id="nav" className={open ? "open" : ""}>
      {nav.map(([h, l]) => <Link key={h} href={`/${h}/`} onClick={() => setOpen(false)}>{l}</Link>)}
      <button onClick={theme}>Switch theme</button>
    </nav></div></header>;
}
