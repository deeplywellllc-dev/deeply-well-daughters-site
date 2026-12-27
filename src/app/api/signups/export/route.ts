import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SIGNUPS_COOKIE, sessionIsValid } from "@/lib/auth";
import { listSignups, signupsToCsv } from "@/lib/signups";

export const runtime = "nodejs";

export async function GET() {
  const cookieStore = await cookies();
  if (!(await sessionIsValid(cookieStore.get(SIGNUPS_COOKIE)?.value))) {
    return NextResponse.json({ error: "Sign in to export the list." }, { status: 401 });
  }
  const csv = signupsToCsv(await listSignups());
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="deeply-well-daughters-signups.csv"',
      "Cache-Control": "no-store",
    },
  });
}
