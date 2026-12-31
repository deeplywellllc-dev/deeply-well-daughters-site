import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CANONICAL_HOST, CANONICAL_REDIRECT_HOSTS, SAY_GRACE_HOSTS, SITE_URL } from "@/lib/site";

function requestHost(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-host");
  const raw = (forwarded || request.headers.get("host") || "").split(",")[0]?.trim().toLowerCase() ?? "";
  return raw.replace(/:\d+$/, "");
}

function isExemptPath(pathname: string): boolean {
  return (
    pathname.startsWith("/api/") ||
    pathname === "/api" ||
    pathname.startsWith("/signups") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  );
}

export function middleware(request: NextRequest) {
  const host = requestHost(request);
  const { pathname, search } = request.nextUrl;

  if (host === "" || host === CANONICAL_HOST || isExemptPath(pathname)) {
    return NextResponse.next();
  }

  if (SAY_GRACE_HOSTS.has(host)) {
    return NextResponse.redirect(new URL("/say-grace", SITE_URL), 308);
  }

  if (CANONICAL_REDIRECT_HOSTS.has(host)) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, SITE_URL), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|og.jpg).*)"],
};
