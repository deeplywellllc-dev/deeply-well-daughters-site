"use client";

import { FormEvent, useState } from "react";
import { DEFAULT_WAITLIST_INTERESTS, SAY_GRACE_INTEREST } from "@/lib/interests";

export function WaitlistForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [conversationTopics, setConversationTopics] = useState("");
  const [friendEmail, setFriendEmail] = useState("");
  const [dietaryPreferences, setDietaryPreferences] = useState("");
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
          age,
          conversationTopics,
          friendEmail,
          dietaryPreferences,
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
      <div className="form-row">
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
      </div>
      <div className="form-row">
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
          <label htmlFor="age">
            Age <span className="optional">optional</span>
          </label>
          <input
            id="age"
            name="age"
            inputMode="numeric"
            autoComplete="off"
            maxLength={40}
            value={age}
            onChange={(event) => setAge(event.target.value)}
          />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="friendEmail">
            Would you like to invite a friend? (Her email){" "}
            <span className="optional">optional</span>
          </label>
          <input
            id="friendEmail"
            name="friendEmail"
            type="email"
            autoComplete="off"
            maxLength={160}
            value={friendEmail}
            onChange={(event) => setFriendEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="dietaryPreferences">
            Dietary preferences <span className="optional">optional</span>
          </label>
          <input
            id="dietaryPreferences"
            name="dietaryPreferences"
            autoComplete="off"
            maxLength={500}
            value={dietaryPreferences}
            onChange={(event) => setDietaryPreferences(event.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="conversationTopics">
          What conversation topics would you enjoy getting another woman&apos;s perspective on?{" "}
          <span className="optional">optional</span>
        </label>
        <textarea
          id="conversationTopics"
          name="conversationTopics"
          rows={3}
          maxLength={1000}
          value={conversationTopics}
          onChange={(event) => setConversationTopics(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="note">What brings you to the table?</label>
        <textarea
          id="note"
          name="note"
          rows={3}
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
      <p className="fine">This waitlist is for Say Grace dinners only. No payment is taken here.</p>
    </form>
  );
}
