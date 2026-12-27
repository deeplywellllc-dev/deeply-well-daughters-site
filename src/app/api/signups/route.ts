import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SIGNUPS_COOKIE, sessionIsValid } from "@/lib/auth";
import { deleteSignup, listSignups } from "@/lib/signups";

export const runtime = "nodejs";

async function requireSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return sessionIsValid(cookieStore.get(SIGNUPS_COOKIE)?.value);
}

export async function GET() {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Sign in to view the list." }, { status: 401 });
  }
  return NextResponse.json({ signups: await listSignups() });
}

export async function DELETE(request: Request) {
  if (!(await requireSession())) {
    return NextResponse.json({ error: "Sign in to update the list." }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const removed = await deleteSignup(id);
  if (!removed) {
    return NextResponse.json({ error: "That entry was not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
