"use client";

import { FormEvent, useState } from "react";
import {
  AGE_RANGES,
  CONVERSATION_CHOICES,
  CONVERSATION_OTHER,
} from "@/lib/waitlist-options";

type Step = "form" | "follow-up" | "done";

export function WaitlistForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [company, setCompany] = useState("");
  const [dietaryPreferences, setDietaryPreferences] = useState("");
  const [conversationChoice, setConversationChoice] = useState("");
  const [conversationOther, setConversationOther] = useState("");
  const [followUpToken, setFollowUpToken] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [step, setStep] = useState<Step>("form");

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
          ageRange,
          company,
        }),
      });
      const payload = (await response.json()) as { error?: string; followUpToken?: string };
      if (!response.ok) {
        setError(payload.error || "We could not save your place just now. Please try again.");
        return;
      }
      setFollowUpToken(payload.followUpToken ?? "");
      setStep(payload.followUpToken ? "follow-up" : "done");
    } catch {
      setError("We could not save your place just now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  async function onFollowUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/waitlist/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: followUpToken,
          dietaryPreferences,
          conversationChoice,
          conversationOther,
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error || "We could not save those notes just now. Please try again.");
        return;
      }
      setStep("done");
    } catch {
      setError("We could not save those notes just now. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (step !== "form") {
    return (
      <div className="confirm" role="status">
        <p className="confirm-title">You&apos;re on the list, Daughter.</p>
        <p>Welcome to Deeply Well Daughters. Watch your inbox, because a note from me is on its way.</p>
        {step === "follow-up" ? (
          <form className="follow-up" onSubmit={onFollowUp}>
            <h3>Help us set your place at the table</h3>
            <div className="field">
              <label htmlFor="dietaryPreferences">
                Any dietary preferences? <span className="optional">optional</span>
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
            <div className="field">
              <label htmlFor="conversationChoice">
                What&apos;s one conversation you&apos;d love to have with a woman in a different stage of life?{" "}
                <span className="optional">optional</span>
              </label>
              <select
                id="conversationChoice"
                name="conversationChoice"
                value={conversationChoice}
                onChange={(event) => setConversationChoice(event.target.value)}
              >
                <option value="">Choose a conversation</option>
                {CONVERSATION_CHOICES.map((choice) => (
                  <option key={choice} value={choice}>
                    {choice}
                  </option>
                ))}
              </select>
            </div>
            {conversationChoice === CONVERSATION_OTHER ? (
              <div className="field">
                <label htmlFor="conversationOther">Tell us</label>
                <textarea
                  id="conversationOther"
                  name="conversationOther"
                  rows={3}
                  maxLength={1000}
                  value={conversationOther}
                  onChange={(event) => setConversationOther(event.target.value)}
                />
              </div>
            ) : null}
            {error ? <p className="form-error" role="alert">{error}</p> : null}
            <div className="follow-up-actions">
              <button className="btn" type="submit" disabled={pending}>
                {pending ? "Saving…" : "Save these notes"}
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => setStep("done")} disabled={pending}>
                Skip
              </button>
            </div>
          </form>
        ) : null}
      </div>
    );
  }

  return (
    <form className="wait-form" onSubmit={onSubmit} noValidate>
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
            required
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="ageRange">Age range</label>
          <select
            id="ageRange"
            name="ageRange"
            required
            value={ageRange}
            onChange={(event) => setAgeRange(event.target.value)}
          >
            <option value="">Choose an age range</option>
            {AGE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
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
        {pending ? "Joining…" : "Join the Waitlist"}
      </button>
      <p className="fine">This waitlist is for Say Grace | A Long Table Dinner. No payment is taken here.</p>
    </form>
  );
}
