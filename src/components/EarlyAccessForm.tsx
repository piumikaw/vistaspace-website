"use client";

import { useState, type FormEvent } from "react";

type EarlyAccessFormProps = {
  variant?: "light" | "dark";
  source?: string;
};

export function EarlyAccessForm({
  variant = "light",
  source = "website",
}: EarlyAccessFormProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          website: honeypot,
          source,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage("You're on the list — we'll be in touch.");
      setEmail("");
      setHoneypot("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    variant === "dark"
      ? "flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-white/40 bg-white/15 text-white placeholder:text-white/50 border border-white/20"
      : "flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/30 bg-secondary text-foreground placeholder:text-muted-foreground border border-border";

  const buttonClass =
    variant === "dark"
      ? "shrink-0 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:opacity-60 bg-white text-primary hover:opacity-90"
      : "shrink-0 rounded-xl px-5 py-3 text-sm font-semibold transition-opacity disabled:opacity-60 bg-primary text-primary-foreground hover:bg-primary/90";

  return (
    <div className={variant === "dark" ? "text-primary-foreground" : ""}>
      <form
        className="flex flex-col sm:flex-row gap-2"
        onSubmit={onSubmit}
        noValidate
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          name="website"
          className="absolute -left-[9999px]"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          disabled={status === "loading"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "success" || status === "error") setStatus("idle");
          }}
          className={inputClass}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={buttonClass}
        >
          {status === "loading" ? "Submitting…" : "Get early access"}
        </button>
      </form>
      {(status === "success" || status === "error") && message && (
        <p
          className={`mt-2 text-sm ${
            status === "error"
              ? "text-red-500"
              : variant === "dark"
                ? "text-white/80"
                : "text-primary"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
