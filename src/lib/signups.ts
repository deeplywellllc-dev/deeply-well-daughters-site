import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { sql } from "@/lib/db";
import { DEFAULT_WAITLIST_INTERESTS, INTERESTS, isInterestId, type InterestId } from "@/lib/interests";
import {
  CONVERSATION_OTHER,
  isAgeRange,
  isConversationChoice,
  type AgeRange,
  type ConversationChoice,
} from "@/lib/waitlist-options";

export type SignupRecord = {
  id: string;
  full_name: string;
  email: string;
  city: string | null;
  age: string | null;
  age_range: string | null;
  conversation_topics: string | null;
  conversation_choice: string | null;
  conversation_other: string | null;
  friend_email: string | null;
  dietary_preferences: string | null;
  founding_member: boolean;
  interests: InterestId[];
  note: string | null;
  created_at: string | Date;
  updated_at: string | Date;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FOLLOW_UP_MS = 1000 * 60 * 60 * 24;

export type SignupInput = {
  fullName: string;
  email: string;
  city: string;
  ageRange: AgeRange;
};

export type FollowUpInput = {
  token: string;
  dietaryPreferences: string;
  conversationChoice: ConversationChoice | "";
  conversationOther: string;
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
  await sql("alter table signups add column if not exists age_range text");
  await sql("alter table signups add column if not exists founding_member boolean not null default false");
  await sql("alter table signups add column if not exists conversation_choice text");
  await sql("alter table signups add column if not exists conversation_other text");
  await sql("alter table signups add column if not exists follow_up_token_hash text");
  await sql("alter table signups add column if not exists follow_up_expires_at timestamptz");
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
  const ageRange = typeof data.ageRange === "string" ? data.ageRange.trim() : "";

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (city.length < 2 || city.length > 80) {
    return { ok: false, error: "Please enter your city." };
  }
  if (!isAgeRange(ageRange)) {
    return { ok: false, error: "Please choose an age range." };
  }

  return {
    ok: true,
    value: { fullName, email, city, ageRange },
  };
}

export function parseFollowUp(body: unknown): { ok: true; value: FollowUpInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please try that again." };
  }
  const data = body as Record<string, unknown>;
  const token = typeof data.token === "string" ? data.token.trim() : "";
  const dietaryPreferences = readMultiline(data.dietaryPreferences ?? data.dietary_preferences);
  const conversationChoiceRaw =
    typeof data.conversationChoice === "string"
      ? data.conversationChoice.trim()
      : typeof data.conversation_choice === "string"
        ? data.conversation_choice.trim()
        : "";
  const conversationOther = readMultiline(data.conversationOther ?? data.conversation_other);

  if (token.length < 20 || token.length > 200) {
    return { ok: false, error: "Please try that again." };
  }
  if (dietaryPreferences.length > 500) {
    return { ok: false, error: "Please keep dietary preferences under 500 characters." };
  }
  if (conversationChoiceRaw !== "" && !isConversationChoice(conversationChoiceRaw)) {
    return { ok: false, error: "Please choose a conversation from the list." };
  }
  if (conversationOther.length > 1000) {
    return { ok: false, error: "Please keep that note under 1,000 characters." };
  }
  if (conversationChoiceRaw === CONVERSATION_OTHER && conversationOther === "") {
    return { ok: false, error: "Please tell us what is on your heart, or choose another conversation." };
  }

  return {
    ok: true,
    value: {
      token,
      dietaryPreferences,
      conversationChoice: conversationChoiceRaw === "" ? "" : conversationChoiceRaw,
      conversationOther: conversationChoiceRaw === CONVERSATION_OTHER ? conversationOther : "",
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

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function hashesMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function upsertSignup(input: SignupInput): Promise<{ followUpToken: string }> {
  await ensureSignupDetailColumns();
  const followUpToken = randomBytes(32).toString("base64url");
  const followUpHash = hashToken(followUpToken);
  const expiresAt = new Date(Date.now() + FOLLOW_UP_MS).toISOString();

  await sql(
    `insert into signups (
       id, full_name, email, city, age_range, founding_member, interests,
       follow_up_token_hash, follow_up_expires_at
     )
     values ($1, $2, $3, $4, $5, true, $6::jsonb, $7, $8::timestamptz)
     on conflict (email) do update set
       full_name = excluded.full_name,
       city = excluded.city,
       age_range = excluded.age_range,
       founding_member = true,
       interests = excluded.interests,
       follow_up_token_hash = excluded.follow_up_token_hash,
       follow_up_expires_at = excluded.follow_up_expires_at,
       updated_at = now()`,
    [
      randomUUID(),
      input.fullName,
      input.email,
      input.city,
      input.ageRange,
      JSON.stringify(DEFAULT_WAITLIST_INTERESTS),
      followUpHash,
      expiresAt,
    ],
  );

  return { followUpToken };
}

export async function saveFollowUp(input: FollowUpInput): Promise<boolean> {
  await ensureSignupDetailColumns();
  const tokenHash = hashToken(input.token);
  const rows = await sql<{ id: string; follow_up_token_hash: string | null; follow_up_expires_at: string | Date | null }>(
    `select id, follow_up_token_hash, follow_up_expires_at
     from signups
     where follow_up_token_hash = $1`,
    [tokenHash],
  );
  const row = rows[0];
  if (!row?.follow_up_token_hash || !hashesMatch(tokenHash, row.follow_up_token_hash)) {
    return false;
  }
  const expires = row.follow_up_expires_at ? new Date(row.follow_up_expires_at).getTime() : 0;
  if (!Number.isFinite(expires) || expires < Date.now()) {
    return false;
  }

  await sql(
    `update signups set
       dietary_preferences = $2,
       conversation_choice = $3,
       conversation_other = $4,
       follow_up_token_hash = null,
       follow_up_expires_at = null,
       updated_at = now()
     where id = $1`,
    [
      row.id,
      emptyToNull(input.dietaryPreferences),
      emptyToNull(input.conversationChoice),
      emptyToNull(input.conversationOther),
    ],
  );
  return true;
}

export async function listSignups(): Promise<SignupRecord[]> {
  await ensureSignupDetailColumns();
  const rows = await sql<SignupRecord>(
    `select
       id, full_name, email, city, age, age_range, conversation_topics, conversation_choice,
       conversation_other, friend_email, dietary_preferences, founding_member, interests, note,
       created_at, updated_at
     from signups
     order by created_at desc`,
  );
  return rows.map((row) => ({
    ...row,
    founding_member: Boolean(row.founding_member),
    interests: normalizeInterests(row.interests),
  }));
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
    "Age range",
    "Age",
    "Founding Member",
    "Conversation",
    "Conversation note",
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
        row.age_range ?? "",
        row.age ?? "",
        row.founding_member ? "Yes" : "No",
        row.conversation_choice ?? "",
        row.conversation_other ?? "",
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
