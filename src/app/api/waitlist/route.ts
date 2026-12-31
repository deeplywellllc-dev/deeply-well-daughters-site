import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { parseSignup, upsertSignup } from "@/lib/signups";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 16000) {
    return NextResponse.json({ error: "That note is a little long. Please shorten it and try again." }, { status: 413 });
  }
  if (!rateLimit(clientKey(request, "waitlist"), 8, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait a moment before sending another note." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please complete the form and try again." }, { status: 400 });
  }

  if (body && typeof body === "object" && "company" in body) {
    const honeypot = (body as { company?: unknown }).company;
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      return NextResponse.json({ ok: true, message: "You're on the list, Daughter." });
    }
  }

  const parsed = parseSignup(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const saved = await upsertSignup(parsed.value);
    return NextResponse.json({
      ok: true,
      message: "You're on the list, Daughter.",
      followUpToken: saved.followUpToken,
    });
  } catch {
    return NextResponse.json({ error: "We could not save your place just now. Please try again." }, { status: 500 });
  }
}
