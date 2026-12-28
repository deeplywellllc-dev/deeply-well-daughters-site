"use client";

import { FormEvent, useState } from "react";
import { DEFAULT_WAITLIST_INTERESTS, SAY_GRACE_INTEREST } from "@/lib/interests";

export function WaitlistForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          city,
          interests: DEFAULT_WAITLIST_INTERESTS,
          note,
          company,
        }),
      });
      const payload = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) {
        setError(payload.error || "We could not save your seat just now. Please try again.");
        return;
      }
      setSaved(true);
    } catch {
      setError("We could not save your seat just now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (saved) {
    return (
      <div className="confirm" role="status">
        <p className="hand">We saved your seat.</p>
        <p>Thank you for writing. We will be in touch as Say Grace — Dinner by Invitation opens.</p>
      </div>
    );
  }

  return (
    <form className="wait-form" onSubmit={onSubmit} noValidate>
      <p className="wait-interest">
        Saving a seat for <strong>{SAY_GRACE_INTEREST.label}</strong>
      </p>
      <div className="field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          required
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="city">City</label>
        <input
          id="city"
          name="city"
          autoComplete="address-level2"
          placeholder="Charlotte, NC"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="note">What brings you to the table?</label>
        <textarea
          id="note"
          name="note"
          rows={4}
          maxLength={1000}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving your seat…" : "Save Your Seat"}
      </button>
      <p className="fine">This is an invitation list for Say Grace — Dinner by Invitation. No payment is taken here.</p>
    </form>
  );
}
