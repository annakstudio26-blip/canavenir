import { NextResponse } from "next/server";
import { checkInquiry, cleanInquiry, inquiryText, type Inquiry } from "@/lib/inquiry";

/**
 * Delivers contact requests to every configured destination (CRM webhook and/or email).
 * It answers `ok` only when a destination accepted the request.
 */
const WINDOW = 10 * 60_000;
const LIMIT = 5;
// Per-instance brake against bursts. Add a shared store or firewall rule for strict limits.
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Destination answered ${res.status}`);
}

function destinations(i: Inquiry): Promise<void>[] {
  const { INQUIRY_WEBHOOK_URL, INQUIRY_WEBHOOK_SECRET, RESEND_API_KEY, INQUIRY_FROM_EMAIL, INQUIRY_TO_EMAIL } = process.env;
  const out: Promise<void>[] = [];
  if (INQUIRY_WEBHOOK_URL) out.push(post(INQUIRY_WEBHOOK_URL, INQUIRY_WEBHOOK_SECRET ? { Authorization: `Bearer ${INQUIRY_WEBHOOK_SECRET}` } : {}, { source: "canavenir-website", receivedAt: new Date().toISOString(), ...i }));
  if (RESEND_API_KEY && INQUIRY_FROM_EMAIL && INQUIRY_TO_EMAIL) out.push(post("https://api.resend.com/emails", { Authorization: `Bearer ${RESEND_API_KEY}` }, { from: INQUIRY_FROM_EMAIL, to: [INQUIRY_TO_EMAIL], reply_to: i.email, subject: `Canavenir : ${i.name}${i.city ? `, ${i.city}` : ""}`, text: inquiryText(i) }));
  return out;
}

const reply = (status: number, code: string, extra = {}) => NextResponse.json({ ok: status === 200, code, ...extra }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 40_000) return reply(413, "too_large");
  const raw = await req.json().catch(() => null);
  if (!raw) return reply(400, "invalid");

  const inquiry = cleanInquiry(raw);
  const fields = checkInquiry(inquiry);
  if (fields.length) return reply(422, "invalid", { fields });
  // Hidden field that only bots complete.
  if ((raw as { website?: unknown }).website) return reply(400, "invalid");
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return reply(429, "limited");

  const jobs = destinations(inquiry);
  if (!jobs.length) return reply(503, "not_configured");
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("[inquiry] delivery failed:", r.reason instanceof Error ? r.reason.message : "unknown");
  return results.some((r) => r.status === "fulfilled") ? reply(200, "sent") : reply(502, "failed");
}
