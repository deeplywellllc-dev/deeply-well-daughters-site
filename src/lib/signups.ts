import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { DEFAULT_WAITLIST_INTERESTS, INTERESTS, isInterestId, type InterestId } from "@/lib/interests";

export type SignupRecord = {
  id: string;
  full_name: string;
  email: string;
  city: string | null;
  age: string | null;
  conversation_topics: string | null;
  friend_email: string | null;
  dietary_preferences: string | null;
  interests: InterestId[];
  note: string | null;
  created_at: string | Date;
  updated_at: string | Date;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type SignupInput = {
  fullName: string;
  email: string;
  city: string;
  age: string;
  conversationTopics: string;
  friendEmail: string;
  dietaryPreferences: string;
  interests: InterestId[];
  note: string;
};

const signupColumnsCache = globalThis as unknown as { signupDetailsReady?: Promise<void> };

export async function ensureSignupDetailColumns(): Promise<void> {
  signupColumnsCache.signupDetailsReady ??= addSignupDetailColumns().catch((error: unknown) => {
    signupColumnsCache.signupDetailsReady = undefined;
    throw error;
  });
  await signupColumnsCache.signupDetailsReady;
}

async function addSignupDetailColumns(): Promise<void> {
  await sql("alter table signups add column if not exists age text");
  await sql("alter table signups add column if not exists conversation_topics text");
  await sql("alter table signups add column if not exists friend_email text");
  await sql("alter table signups add column if not exists dietary_preferences text");
}

function readText(value: unknown): string {
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function readMultiline(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseSignup(body: unknown): { ok: true; value: SignupInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }
  const data = body as Record<string, unknown>;
  const fullName = typeof data.fullName === "string" ? data.fullName.trim().replace(/\s+/g, " ") : "";
  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const city = typeof data.city === "string" ? data.city.trim().replace(/\s+/g, " ") : "";
  const age = readText(data.age);
  const conversationTopics = readMultiline(data.conversationTopics ?? data.conversation_topics);
  const friendEmailRaw = typeof data.friendEmail === "string"
    ? data.friendEmail
    : typeof data.friend_email === "string"
      ? data.friend_email
      : "";
  const friendEmail = friendEmailRaw.trim().toLowerCase();
  const dietaryPreferences = readMultiline(data.dietaryPreferences ?? data.dietary_preferences);
  const note = typeof data.note === "string" ? data.note.trim() : "";

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (city.length > 80) {
    return { ok: false, error: "Please shorten the city name." };
  }
  if (age.length > 40) {
    return { ok: false, error: "Please shorten the age field." };
  }
  if (conversationTopics.length > 1000) {
    return { ok: false, error: "Please keep conversation topics under 1,000 characters." };
  }
  if (friendEmail !== "" && (!EMAIL_PATTERN.test(friendEmail) || friendEmail.length > 160)) {
    return { ok: false, error: "Please enter a valid email for your friend, or leave that field blank." };
  }
  if (dietaryPreferences.length > 500) {
    return { ok: false, error: "Please keep dietary preferences under 500 characters." };
  }
  if (note.length > 1000) {
    return { ok: false, error: "Please keep your note under 1,000 characters." };
  }

  return {
    ok: true,
    value: {
      fullName,
      email,
      city,
      age,
      conversationTopics,
      friendEmail,
      dietaryPreferences,
      interests: DEFAULT_WAITLIST_INTERESTS,
      note,
    },
  };
}

function normalizeInterests(value: unknown): InterestId[] {
  const parsed = typeof value === "string" ? safeJson(value) : value;
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is InterestId => typeof item === "string" && isInterestId(item));
}

function safeJson(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

function emptyToNull(value: string): string | null {
  return value === "" ? null : value;
}

export async function upsertSignup(input: SignupInput): Promise<void> {
  await ensureSignupDetailColumns();
  await sql(
    `insert into signups (
       id, full_name, email, city, age, conversation_topics, friend_email, dietary_preferences, interests, note
     )
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10)
     on conflict (email) do update set
       full_name = excluded.full_name,
       city = excluded.city,
       age = excluded.age,
       conversation_topics = excluded.conversation_topics,
       friend_email = excluded.friend_email,
       dietary_preferences = excluded.dietary_preferences,
       interests = excluded.interests,
       note = excluded.note,
       updated_at = now()`,
    [
      randomUUID(),
      input.fullName,
      input.email,
      emptyToNull(input.city),
      emptyToNull(input.age),
      emptyToNull(input.conversationTopics),
      emptyToNull(input.friendEmail),
      emptyToNull(input.dietaryPreferences),
      JSON.stringify(input.interests),
      emptyToNull(input.note),
    ],
  );
}

export async function listSignups(): Promise<SignupRecord[]> {
  await ensureSignupDetailColumns();
  const rows = await sql<SignupRecord>(
    `select
       id, full_name, email, city, age, conversation_topics, friend_email, dietary_preferences,
       interests, note, created_at, updated_at
     from signups
     order by created_at desc`,
  );
  return rows.map((row) => ({ ...row, interests: normalizeInterests(row.interests) }));
}

export async function deleteSignup(id: string): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return false;
  const rows = await sql<{ id: string }>("delete from signups where id = $1 returning id", [id]);
  return rows.length > 0;
}

function csvCell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function signupsToCsv(rows: SignupRecord[]): string {
  const header = [
    "Saved",
    "Updated",
    "Full name",
    "Email",
    "City",
    "Age",
    "Conversation topics",
    "Friend email",
    "Dietary preferences",
    "Interests",
    "What brings you to the table",
  ];
  const lines = [header.map(csvCell).join(",")];
  for (const row of rows) {
    const interests = row.interests
      .map((id) => INTERESTS.find((item) => item.id === id)?.label ?? id)
      .join("; ");
    lines.push(
      [
        formatStamp(row.created_at),
        formatStamp(row.updated_at),
        row.full_name,
        row.email,
        row.city ?? "",
        row.age ?? "",
        row.conversation_topics ?? "",
        row.friend_email ?? "",
        row.dietary_preferences ?? "",
        interests,
        row.note ?? "",
      ]
        .map(csvCell)
        .join(","),
    );
  }
  return `${lines.join("\n")}\n`;
}

function formatStamp(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString();
}
