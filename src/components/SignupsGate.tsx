"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function SignupsGate({ locked }: { locked: boolean }) {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/signups/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error || "That access key did not match.");
        return;
      }
      router.refresh();
    } catch {
      setError("Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (locked) {
    return (
      <div className="admin-card">
        <p className="eyebrow">Signup list</p>
        <h1>The list is locked</h1>
        <p>Add the signup access key for this site, then return here to review and export names.</p>
      </div>
    );
  }

  return (
    <form className="admin-card wait-form" onSubmit={onSubmit}>
      <p className="eyebrow">Signup list</p>
      <h1>Review the table</h1>
      <p>Enter the access key to see Say Grace — Dinner by Invitation seats.</p>
      <div className="field">
        <label htmlFor="token">Access key</label>
        <input
          id="token"
          name="token"
          type="password"
          autoComplete="current-password"
          value={token}
          onChange={(event) => setToken(event.target.value)}
        />
      </div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open the list"}
      </button>
    </form>
  );
}
