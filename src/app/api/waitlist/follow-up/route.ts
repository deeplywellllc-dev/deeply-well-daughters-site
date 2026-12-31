import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { parseFollowUp, saveFollowUp } from "@/lib/signups";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 16000) {
    return NextResponse.json({ error: "That note is a little long. Please shorten it and try again." }, { status: 413 });
  }
  if (!rateLimit(clientKey(request, "waitlist-follow-up"), 8, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait a moment before sending another note." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please try that again." }, { status: 400 });
  }

  const parsed = parseFollowUp(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const saved = await saveFollowUp(parsed.value);
    if (!saved) {
      return NextResponse.json({ error: "Please try that again." }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: "We could not save those notes just now. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
