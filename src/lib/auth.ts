import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { sql } from "@/lib/db";

export const SIGNUPS_COOKIE = "dwd_signups";
const SESSION_MS = 1000 * 60 * 60 * 12;

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export async function accessConfigured(): Promise<boolean> {
  return (await getAccessToken()) !== null;
}

export async function getAccessToken(): Promise<string | null> {
  const fromEnv = process.env.SIGNUPS_ACCESS_TOKEN?.trim() ?? "";
  if (fromEnv !== "") return fromEnv;
  if (published()) return null;

  const path = "/tmp/dwd-local-signups-token";
  try {
    const existing = (await readFile(path, "utf8")).trim();
    if (existing !== "") return existing;
  } catch {
    // First local run creates a token for this machine only.
  }
  const token = randomBytes(18).toString("base64url");
  await mkdir("/tmp", { recursive: true });
  await writeFile(path, token, { mode: 0o600 });
  return token;
}

async function sessionKey(): Promise<string> {
  const existing = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    ["session_key"],
  );
  if (existing[0]?.value) return existing[0].value;
  const value = randomBytes(32).toString("hex");
  await sql(
    "insert into app_secrets (name, value) values ($1, $2) on conflict (name) do nothing",
    ["session_key", value],
  );
  const stored = await sql<{ value: string }>(
    "select value from app_secrets where name = $1",
    ["session_key"],
  );
  return stored[0]?.value ?? value;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

export async function createSessionValue(): Promise<string> {
  const exp = String(Date.now() + SESSION_MS);
  const key = await sessionKey();
  return `${exp}.${sign(exp, key)}`;
}

export async function sessionIsValid(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue) return false;
  const [exp, signature] = cookieValue.split(".");
  if (!exp || !signature) return false;
  const expires = Number(exp);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  const key = await sessionKey();
  const expected = sign(exp, key);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

export function cookieSecure(): boolean {
  return process.env.NODE_ENV === "production";
}
