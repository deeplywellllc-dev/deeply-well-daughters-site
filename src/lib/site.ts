export const SITE_URL = "https://deeplywelldaughters.com";
export const SITE_NAME = "Deeply Well Daughters, LLC";
export const CANONICAL_HOST = "deeplywelldaughters.com";

export const SAY_GRACE_HOSTS = new Set(["saygracedinner.com", "www.saygracedinner.com"]);
export const CANONICAL_REDIRECT_HOSTS = new Set([
  "www.deeplywelldaughters.com",
  "deeply-well-daughters-site.vercel.app",
]);

export const PUBLIC_PATHS = ["/", "/say-grace", "/membership", "/risa-story", "/summer-salons"] as const;

export function waitlistHref(onHome: boolean): string {
  return onHome ? "#waitlist" : "/#waitlist";
}
