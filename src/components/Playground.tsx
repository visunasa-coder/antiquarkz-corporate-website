"use client";
import { useRef, useState, type PointerEvent } from "react";
const start = [
  { x: 200, y: 60, label: "AI", c: "#4b14e0", say: "AI: teaching computers to spot patterns. Coffee not included." },
  { x: 330, y: 150, label: "Code", c: "#007c99", say: "Code: where one missing comma becomes an adventure." },
  { x: 290, y: 300, label: "Bio", c: "#0a8a55", say: "Biotech: life has been running experiments far longer than we have." },
  { x: 110, y: 300, label: "Data", c: "#c0306a", say: "Bioinformatics: very long strings of A, T, G and C." },
  { x: 70, y: 150, label: "R&D", c: "#b25a00", say: "R&D: try, learn, try again." },
];
export default function Playground() {
  const [atoms, setAtoms] = useState(start);
  const [say, setSay] = useState("Drag an atom, or tap one to meet it.");
  const held = useRef<number | null>(null);
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (held.current === null) return;
    const box = e.currentTarget.getBoundingClientRect();
    const clamp = (n: number) => Math.min(365, Math.max(35, n));
    const x = clamp(((e.clientX - box.left) / box.width) * 400), y = clamp(((e.clientY - box.top) / box.height) * 400);
    setAtoms(a => a.map((p, i) => i === held.current ? { ...p, x, y } : p));
  };
  const drop = () => { held.current = null; };
  const shake = () => { setAtoms(a => a.map(p => ({ ...p, x: 50 + Math.random() * 300, y: 50 + Math.random() * 300 }))); setSay("New molecule! Scientific value: zero. Fun value: high."); };
  return <div className="play">
    <svg viewBox="0 0 400 400" onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} onPointerLeave={drop} role="group" aria-label="Playable molecule">
      {atoms.map((a, i) => { const b = atoms[(i + 1) % atoms.length]; return <line key={a.label} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />; })}
      {atoms.map((a, i) => <g key={a.label} className="atom" role="button" tabIndex={0} aria-label={a.label} style={{ transform: `translate(${a.x}px,${a.y}px)` }}
        onPointerDown={() => { held.current = i; setSay(a.say); }} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSay(a.say); } }}>
        <circle r="34" fill={a.c} /><text textAnchor="middle" dy="5">{a.label}</text></g>)}
    </svg>
    <p role="status">{say}</p>
    <button className="btn" onClick={shake}>Shake the molecule</button>
  </div>;
}
