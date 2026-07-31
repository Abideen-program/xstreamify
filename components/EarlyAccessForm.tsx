"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function EarlyAccessForm({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try again.");
        return;
      }

      setStatus("success");
      setMessage("You're on the list. We'll email you when your vault is ready.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Couldn't reach the server. Check your connection and try again.");
    }
  }

  const isDark = variant === "dark";

  return (
    <form id="early-access" onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`flex-1 rounded-full border px-5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-brand-red ${
            isDark
              ? "border-line-dark bg-ink-soft text-paper placeholder:text-paper/40"
              : "border-line-light bg-white text-ink placeholder:text-ink/40"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="whitespace-nowrap rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-brand-red-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Joining…" : "Get Early Access"}
        </button>
      </div>
      {message && (
        <p
          role="status"
          className={`mt-3 text-sm ${status === "success" ? "text-brand-green" : "text-red-400"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
