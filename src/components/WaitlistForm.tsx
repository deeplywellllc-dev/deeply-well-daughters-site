"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { INTERESTS, type InterestId } from "@/lib/interests";

function interestsFromQuery(interest: string | null): InterestId[] {
  if (interest === "garden" || interest === "book" || interest === "merch") return [interest];
  if (interest === "saygrace") return ["book"];
  return [];
}

export function WaitlistForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");
  const [company, setCompany] = useState("");
  const [interests, setInterests] = useState<InterestId[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const searchParams = useSearchParams();
  const interestParam = searchParams.get("interest");

  useEffect(() => {
    const next = interestsFromQuery(interestParam);
    if (next.length > 0) setInterests(next);
  }, [interestParam]);

  const selected = useMemo(() => new Set(interests), [interests]);

  function toggle(id: InterestId) {
    setInterests((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (interests.length === 0) {
      setError("Please choose at least one way to join the table.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, city, interests, note, company }),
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
        <p>Thank you for writing. We will be in touch as Say Grace and Abigail&apos;s Garden open.</p>
      </div>
    );
  }

  return (
    <form className="wait-form" onSubmit={onSubmit} noValidate>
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
      <fieldset className="field interests">
        <legend>I would like to hear about</legend>
        {INTERESTS.map((item) => (
          <label key={item.id} className="check">
            <input
              type="checkbox"
              name="interests"
              value={item.id}
              checked={selected.has(item.id)}
              onChange={() => toggle(item.id)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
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
      <p className="fine">This is an invitation and pre-order interest list. No payment is taken here.</p>
    </form>
  );
}
