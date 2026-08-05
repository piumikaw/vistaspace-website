"use client";

import { useState, type FormEvent } from "react";

type EarlyAccessFormProps = {
  variant?: "light" | "dark";
};

export function EarlyAccessForm({ variant = "light" }: EarlyAccessFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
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
          name="_gotcha"
          className="absolute -left-[9999px]"
          defaultValue=""
        />
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "success") setStatus("idle");
          }}
          className={inputClass}
        />
        <button type="submit" className={buttonClass}>
          Get early access
        </button>
      </form>
      {status === "success" && (
        <p
          className={`mt-2 text-sm ${
            variant === "dark" ? "text-white/80" : "text-primary"
          }`}
        >
          You&apos;re on the list — we&apos;ll be in touch.
        </p>
      )}
    </div>
  );
}
