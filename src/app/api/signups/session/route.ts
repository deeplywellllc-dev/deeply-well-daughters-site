import { NextResponse } from "next/server";
import {
  SIGNUPS_COOKIE,
  cookieSecure,
  createSessionValue,
  getAccessToken,
  tokensMatch,
} from "@/lib/auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "signups-login"), 10, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait before trying again." }, { status: 429 });
  }

  const expected = await getAccessToken();
  if (!expected) {
    return NextResponse.json({ error: "The signup list is locked until its access key is added." }, { status: 503 });
  }

  let token = "";
  try {
    const body = (await request.json()) as { token?: unknown };
    token = typeof body.token === "string" ? body.token.trim() : "";
  } catch {
    return NextResponse.json({ error: "Enter the access key." }, { status: 400 });
  }

  if (!tokensMatch(token, expected)) {
    return NextResponse.json({ error: "That access key did not match." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SIGNUPS_COOKIE, await createSessionValue(), {
    httpOnly: true,
    sameSite: "lax",
    secure: cookieSecure(),
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SIGNUPS_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: cookieSecure(),
    path: "/",
    maxAge: 0,
  });
  return response;
}
