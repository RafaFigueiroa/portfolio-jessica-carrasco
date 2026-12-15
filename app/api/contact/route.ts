import { NextResponse } from "next/server";
import { copy } from "@/app/components/copy";

export const runtime = "nodejs";

const attempts = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

type ContactInput = { name: string; email: string; subject: string; message: string; website?: string };

function validInput(value: unknown): value is ContactInput {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return typeof data.name === "string" && data.name.trim().length > 0 && data.name.length <= 120 && !/[\r\n\0]/.test(data.name)
    && typeof data.email === "string" && data.email.length <= 254 && EMAIL_RE.test(data.email.trim()) && !/[\r\n\0]/.test(data.email)
    && typeof data.subject === "string" && data.subject.trim().length > 0 && data.subject.length <= 160 && !/[\r\n\0]/.test(data.subject)
    && typeof data.message === "string" && data.message.trim().length > 0 && data.message.length <= 8000
    && (data.website === undefined || typeof data.website === "string");
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

function limited(key: string, now = Date.now()) {
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) { attempts.set(key, recent); return true; }
  recent.push(now);
  attempts.set(key, recent);
  if (attempts.size > 5000) for (const [entry, times] of attempts) if (!times.some((time) => now - time < WINDOW_MS)) attempts.delete(entry);
  return false;
}

export async function POST(request: Request) {
  const host = request.headers.get("host");
  if (!host) return NextResponse.json({ code: "invalid" }, { status: 400 });
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProto === "https" ? "https" : forwardedProto === "http" ? "http" : new URL(request.url).protocol.slice(0, -1);
  const origin = `${protocol}://${host}`;
  if (request.headers.get("origin") !== origin) return NextResponse.json({ code: "invalid" }, { status: 403 });
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 12_000) return NextResponse.json({ code: "invalid" }, { status: 413 });
  let input: unknown;
  try { const raw = await request.text(); if (new TextEncoder().encode(raw).byteLength > 12_000) return NextResponse.json({ code: "invalid" }, { status: 413 }); input = JSON.parse(raw); }
  catch { return NextResponse.json({ code: "invalid" }, { status: 400 }); }
  if (!validInput(input)) return NextResponse.json({ code: "invalid" }, { status: 400 });
  // Bots receive a generic success without triggering an email.
  if (input.website?.trim()) return NextResponse.json({ ok: true });
  const clientKey = (request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown").slice(0, 100);
  if (limited(clientKey)) return NextResponse.json({ code: "rate_limited" }, { status: 429 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = copy.en.contactEmailSetting.trim();
  if (!apiKey || !from || !EMAIL_RE.test(from) || !to || !EMAIL_RE.test(to)) return NextResponse.json({ code: "unavailable" }, { status: 503 });
  const name = input.name.trim(); const email = input.email.trim(); const subject = input.subject.trim(); const message = input.message.trim();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `[Portfolio contact] ${subject}`, text: `From: ${name}\nEmail: ${email}\n\n${message}`, html: `<p><strong>From:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return NextResponse.json({ code: "send_error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ code: "send_error" }, { status: 502 }); }
}
