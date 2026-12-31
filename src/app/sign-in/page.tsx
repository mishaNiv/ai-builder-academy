"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      if (error) {
        setError(error.message ?? "Could not sign in. Please try again.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-950">Sign in</h1>
      <form className="mt-8 space-y-4" method="post" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-slate-700">Email<input className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" type="email" name="email" autoComplete="email" required /></label>
        <label className="block text-sm font-semibold text-slate-700">Password<input className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" type="password" name="password" autoComplete="current-password" required /></label>
        {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
        <button className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white disabled:opacity-60" type="submit" disabled={submitting}>{submitting ? "Signing in..." : "Sign in"}</button>
      </form>
      <div className="mt-6 text-sm text-slate-600">
        <p>New to AI Builder Academy?</p>
        <Link className="mt-3 block rounded-lg border border-slate-300 px-4 py-3 text-center font-semibold text-slate-950" href="/sign-up">Sign up</Link>
      </div>
    </main>
  );
}
