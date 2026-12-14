"use client";

import { FormEvent, useState } from "react";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: form.get("username"), password: form.get("password") }),
      });
      if (!response.ok) {
        setError(response.status === 503 ? "Admin login is not configured yet." : "Username or password is incorrect.");
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      window.location.assign(next?.startsWith("/admin") ? next : "/admin");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f2f7] px-5 text-[#301b30]">
      <section className="w-full max-w-md rounded-3xl border border-[#55052d14] bg-white p-8 shadow-xl shadow-[#301b3010] sm:p-10">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#805b88]">Jessica Carrasco</p>
        <h1 className="text-4xl font-normal tracking-[-.05em]">Admin sign in</h1>
        <p className="mb-8 mt-3 text-sm leading-relaxed text-[#716175]">Sign in to manage the portfolio content.</p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium">
            Username
            <input className="mt-2 w-full rounded-xl border border-[#d8ccdf] px-4 py-3 outline-none transition focus:border-[#55052d] focus:ring-2 focus:ring-[#55052d20]" name="username" autoComplete="username" required maxLength={200} />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input className="mt-2 w-full rounded-xl border border-[#d8ccdf] px-4 py-3 outline-none transition focus:border-[#55052d] focus:ring-2 focus:ring-[#55052d20]" name="password" type="password" autoComplete="current-password" required maxLength={1000} />
          </label>
          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          <button className="w-full rounded-xl bg-[#55052d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#711047] hover:text-white active:bg-[#711047] active:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55052d] disabled:cursor-wait disabled:bg-[#55052d] disabled:text-white/80 disabled:opacity-100" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </section>
    </main>
  );
}
