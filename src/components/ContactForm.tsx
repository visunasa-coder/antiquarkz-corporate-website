"use client";
import { useEffect, useState, type FormEvent } from "react";
import { types, validate } from "@/lib/validation";
export default function ContactForm() {
  const [ready, setReady] = useState<boolean | null>(null);
  const [note, setNote] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("/api/contact").then(r => r.json()).then(d => setReady(d.configured === true)).catch(() => setReady(false)); }, []);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const data = Object.fromEntries(new FormData(form));
    const { errors } = validate(data); if (errors.length) return setNote(errors.join(" "));
    setBusy(true); setNote("Sending…");
    try { const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) }); const d = await r.json();
      if (r.ok && d.ok) { form.reset(); setNote("Your enquiry was sent."); } else setNote(d.error || "Not sent."); }
    catch { setNote("Not sent. Please email us directly."); }
    setBusy(false);
  }
  return <form onSubmit={send} noValidate>
    {ready === false && <p className="notice">Online submission is awaiting configuration. Please use the email address above.</p>}
    <label>Name<input name="name" autoComplete="name" maxLength={80} required /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required /></label>
    <label>Enquiry type<select name="type">{types.map(t => <option key={t}>{t}</option>)}</select></label>
    <label>Message<textarea name="message" rows={6} maxLength={4000} required /></label>
    <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <button className="btn" disabled={!ready || busy}>Send enquiry</button>
    <p role="status">{note}</p>
  </form>;
}
