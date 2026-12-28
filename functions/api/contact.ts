import { validate } from "../../src/lib/validation";
type Env = { RESEND_API_KEY?: string; CONTACT_FROM?: string; CONTACT_TO?: string };
type Ctx = { request: Request; env: Env };
const ready = (e: Env) => Boolean(e.RESEND_API_KEY && e.CONTACT_FROM && e.CONTACT_TO);
const reply = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
export const onRequestGet = ({ env }: Ctx) => reply({ configured: ready(env) });
export async function onRequestPost({ request, env }: Ctx) {
  if (!ready(env)) return reply({ error: "The form is not configured yet." }, 503);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply({ error: "Request refused." }, 403);
  const raw = await request.text();
  if (raw.length > 10000) return reply({ error: "Message too large." }, 413);
  let data: unknown;
  try { data = JSON.parse(raw); } catch { return reply({ error: "Invalid request." }, 400); }
  if (!data || typeof data !== "object") return reply({ error: "Invalid request." }, 400);
  const { v, errors } = validate(data as Record<string, unknown>);
  if (errors.length) return reply({ error: errors.join(" ") }, 400);
  const sent = await fetch("https://api.resend.com/emails", { method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: env.CONTACT_TO, reply_to: v.email, subject: `${v.type} enquiry`, text: `${v.name} <${v.email}>\n\n${v.message}` }) }).catch(() => null);
  return sent?.ok ? reply({ ok: true }) : reply({ error: "Delivery failed. Please email us directly." }, 502);
}
