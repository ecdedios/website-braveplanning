"use client";

import { useId, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

type Props = {
  /** "light" sits on cream; "dark" sits on the terracotta band. */
  variant?: "light" | "dark";
  buttonLabel?: string;
};

export function SignupForm({ variant = "light", buttonLabel = "Keep me posted" }: Props) {
  const uid = useId();
  const emailId = `${uid}-email`;
  const msgId = `${uid}-msg`;
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(data.get("email") ?? ""),
          website: String(data.get("website") ?? ""), // honeypot
        }),
      });
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      if (res.ok) {
        setStatus("success");
        setMessage(body?.message ?? "You're on the list. We'll be in touch.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(body?.message ?? "Something went wrong. Please try again in a moment.");
      }
    } catch {
      setStatus("error");
      setMessage("We couldn't reach the server. Check your connection and try again.");
    }
  }

  const dark = variant === "dark";
  const loading = status === "loading";

  if (status === "success") {
    return (
      <div
        role="status"
        className={`rounded-2xl border-2 px-5 py-4 text-lg font-medium ${
          dark
            ? "border-marigold bg-terracotta-deep text-cream"
            : "border-marigold-deep bg-marigold/25 text-cocoa"
        }`}
      >
        <span aria-hidden="true">🎉 </span>
        {message}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-xl">
      <label
        htmlFor={emailId}
        className={`mb-2 block text-sm font-semibold ${dark ? "text-cream" : "text-cocoa"}`}
      >
        Your email
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          disabled={loading}
          aria-invalid={status === "error"}
          aria-describedby={msgId}
          className="min-h-14 w-full rounded-full border-2 border-cocoa bg-white px-6 text-base text-cocoa placeholder:text-cocoa-soft/70 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-14 shrink-0 cursor-pointer rounded-full bg-marigold px-8 text-base font-bold text-cocoa shadow-[0_4px_0_0_var(--color-cocoa)] transition hover:bg-marigold-deep active:translate-y-0.5 active:shadow-[0_2px_0_0_var(--color-cocoa)] disabled:cursor-wait disabled:opacity-70"
        >
          {loading ? "Saving your spot…" : buttonLabel}
        </button>
      </div>

      {/* Honeypot: real people never see or fill this. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p
        id={msgId}
        role={status === "error" ? "alert" : undefined}
        aria-live="polite"
        className={`mt-3 min-h-6 text-sm font-medium ${
          status === "error"
            ? dark
              ? "text-marigold"
              : "text-terracotta-deep"
            : dark
              ? "text-cream/90"
              : "text-cocoa-soft"
        }`}
      >
        {status === "error" ? message : "No spam. One note when we launch. Unsubscribe anytime."}
      </p>
    </form>
  );
}
