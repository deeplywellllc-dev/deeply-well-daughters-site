"use client";

import { useRouter } from "next/navigation";
import { interestLabel } from "@/lib/interests";
import type { SignupRecord } from "@/lib/signups";

function stamp(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

function cell(value: string | null | undefined): string {
  return value && value.trim() !== "" ? value : "—";
}

export function SignupsTable({ rows }: { rows: SignupRecord[] }) {
  const router = useRouter();

  async function signOut() {
    await fetch("/api/signups/session", { method: "DELETE" });
    router.refresh();
  }

  async function remove(id: string) {
    const response = await fetch(`/api/signups?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (response.ok) router.refresh();
  }

  return (
    <div className="admin-shell">
      <div className="admin-toolbar">
        <div>
          <p className="eyebrow">Signup list</p>
          <h1>Say Grace — A Dinner Invitation</h1>
          <p>{rows.length === 1 ? "1 name saved" : `${rows.length} names saved`}</p>
        </div>
        <div className="admin-actions">
          <a className="btn" href="/api/signups/export">Export CSV</a>
          <button className="btn btn-ghost" type="button" onClick={signOut}>Sign out</button>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="empty">No seats saved yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Saved</th>
                <th>Name</th>
                <th>Email</th>
                <th>City</th>
                <th>Age range</th>
                <th>Age</th>
                <th>Founding Member</th>
                <th>Conversation</th>
                <th>Conversation note</th>
                <th>Conversation topics</th>
                <th>Friend email</th>
                <th>Dietary preferences</th>
                <th>Interest</th>
                <th>Note</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{stamp(row.created_at)}</td>
                  <td>{row.full_name}</td>
                  <td>{row.email}</td>
                  <td>{cell(row.city)}</td>
                  <td>{cell(row.age_range)}</td>
                  <td>{cell(row.age)}</td>
                  <td>{row.founding_member ? "Yes" : "No"}</td>
                  <td>{cell(row.conversation_choice)}</td>
                  <td>{cell(row.conversation_other)}</td>
                  <td>{cell(row.conversation_topics)}</td>
                  <td>{cell(row.friend_email)}</td>
                  <td>{cell(row.dietary_preferences)}</td>
                  <td>{row.interests.map(interestLabel).join("; ")}</td>
                  <td>{cell(row.note)}</td>
                  <td>
                    <button className="text-btn" type="button" onClick={() => remove(row.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
