"use client";

import { useState } from "react";
import { API_URL } from "@/lib/site";

/** Android waitlist form. Posts to the Ringwise API; the hidden "company" field catches bots. */
export function Waitlist({ source = "android-page" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const r = await fetch(`${API_URL}/v1/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, platform: "android", source, locale: navigator.language, company }),
      });
      if (r.ok) return setState("done");
      setError(r.status === 422 ? "That email address doesn't look right." : r.status === 429 ? "Too many tries. Please wait a bit." : "Something went wrong. Please try again.");
    } catch {
      setError("Couldn't connect. Check your connection and try again.");
    }
    setState("error");
  }

  if (state === "done") {
    return (
      <div className="waitlist-done" role="status">
        <b>You're on the list.</b>
        <span className="dim">We'll email you once, the day Ringwise lands on Google Play.</span>
      </div>
    );
  }

  return (
    <>
      <form className="waitlist" onSubmit={submit}>
        <label htmlFor="wl-email" className="skip">Email address</label>
        <input id="wl-email" type="email" required autoComplete="email" inputMode="email" placeholder="you@example.com"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company"
          value={company} onChange={(e) => setCompany(e.target.value)} />
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Joining…" : "Join the waitlist"}
        </button>
      </form>
      {state === "error" && <p className="waitlist-msg err" role="alert">{error}</p>}
    </>
  );
}
