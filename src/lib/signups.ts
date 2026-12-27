import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { INTERESTS, isInterestId, type InterestId } from "@/lib/interests";

export type SignupRecord = {
  id: string;
  full_name: string;
  email: string;
  city: string | null;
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
  interests: InterestId[];
  note: string;
};

export function parseSignup(body: unknown): { ok: true; value: SignupInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please complete the form and try again." };
  }
  const data = body as Record<string, unknown>;
  const fullName = typeof data.fullName === "string" ? data.fullName.trim().replace(/\s+/g, " ") : "";
  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const city = typeof data.city === "string" ? data.city.trim().replace(/\s+/g, " ") : "";
  const note = typeof data.note === "string" ? data.note.trim() : "";
  const rawInterests = Array.isArray(data.interests) ? data.interests : [];

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (city.length > 80) {
    return { ok: false, error: "Please shorten the city name." };
  }
  if (note.length > 1000) {
    return { ok: false, error: "Please keep your note under 1,000 characters." };
  }

  const interests = [...new Set(rawInterests.filter((item): item is string => typeof item === "string"))]
    .filter(isInterestId);
  if (interests.length === 0) {
    return { ok: false, error: "Please choose at least one way to join the table." };
  }

  return {
    ok: true,
    value: { fullName, email, city, interests, note },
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

export async function upsertSignup(input: SignupInput): Promise<void> {
  await sql(
    `insert into signups (id, full_name, email, city, interests, note)
     values ($1, $2, $3, $4, $5::jsonb, $6)
     on conflict (email) do update set
       full_name = excluded.full_name,
       city = excluded.city,
       interests = excluded.interests,
       note = excluded.note,
       updated_at = now()`,
    [
      randomUUID(),
      input.fullName,
      input.email,
      input.city === "" ? null : input.city,
      JSON.stringify(input.interests),
      input.note === "" ? null : input.note,
    ],
  );
}

export async function listSignups(): Promise<SignupRecord[]> {
  const rows = await sql<SignupRecord>(
    `select id, full_name, email, city, interests, note, created_at, updated_at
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
  const header = ["Saved", "Updated", "Full name", "Email", "City", "Interests", "What brings you to the table"];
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
