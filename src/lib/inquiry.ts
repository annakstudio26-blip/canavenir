/** Shared by the contact form and /api/inquiry, so both sides apply the same rules. */
export type Inquiry = {
  name: string; email: string; whatsapp: string; language: string; city: string; date: string;
  services: string[]; package: string; message: string; plan: string; locale: string; consent: boolean;
};
export type InquiryField = "name" | "email" | "whatsapp" | "consent";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function cleanInquiry(raw: unknown): Inquiry {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const line = (v: unknown, max: number) => text(v, max).replace(/[\r\n\t]+/g, " ");
  return {
    name: line(r.name, 120), email: line(r.email, 200), whatsapp: line(r.whatsapp, 40), language: line(r.language, 20), city: line(r.city, 100), date: line(r.date, 20),
    services: Array.isArray(r.services) ? r.services.slice(0, 12).map((s) => line(s, 80)).filter(Boolean) : [],
    package: line(r.package, 80), message: text(r.message, 4000), plan: text(r.plan, 6000), locale: line(r.locale, 5), consent: r.consent === true,
  };
}
export function checkInquiry(i: Inquiry): InquiryField[] {
  const bad: InquiryField[] = [];
  if (i.name.length < 2) bad.push("name");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(i.email)) bad.push("email");
  const digits = i.whatsapp.replace(/\D/g, "");
  if (!/^[+\d][\d\s().-]*$/.test(i.whatsapp) || digits.length < 8 || digits.length > 15) bad.push("whatsapp");
  if (!i.consent) bad.push("consent");
  return bad;
}
export function inquiryText(i: Inquiry): string {
  const rows: [string, string][] = [["Nom", i.name], ["Courriel", i.email], ["WhatsApp", i.whatsapp], ["Langue", i.language], ["Ville", i.city], ["Arrivée", i.date], ["Services", i.services.join(", ")], ["Forfait", i.package]];
  return [...rows.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`), i.message && `\n${i.message}`, i.plan && `\n${i.plan}`].filter(Boolean).join("\n");
}
