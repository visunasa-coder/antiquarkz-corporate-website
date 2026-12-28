export const types = ["Business","Research collaboration","Institutional","General"];
export function validate(d: Record<string, unknown>) {
  const s = (k:string) => typeof d[k] === "string" ? (d[k] as string).trim() : "";
  const v = { name:s("name"), email:s("email"), type:s("type"), message:s("message"), website:s("website") };
  const errors: string[] = [];
  if (v.name.length < 2 || v.name.length > 80 || /[\r\n]/.test(v.name)) errors.push("Enter your name (2–80 characters).");
  if (v.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.push("Enter a valid email address.");
  if (!types.includes(v.type)) errors.push("Choose an enquiry type.");
  if (v.message.length < 20 || v.message.length > 4000) errors.push("Write a message of 20–4000 characters.");
  if (v.website) errors.push("Submission rejected.");
  return { v, errors };
}
