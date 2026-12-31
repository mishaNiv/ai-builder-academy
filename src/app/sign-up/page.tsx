"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { MIN_PASSWORD_LENGTH } from "@/lib/password-policy";

const inputClass = "mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal";

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [industryChoice, setIndustryChoice] = useState("");
  const [reasonChoice, setReasonChoice] = useState("");
  const [password, setPassword] = useState("");
  const passwordTooShort = password.length > 0 && password.length < MIN_PASSWORD_LENGTH;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
        age: Number(form.get("age")),
        industry: String(form.get(industryChoice === "other" ? "customIndustry" : "industry")).trim(),
        learningReason: String(form.get(reasonChoice === "other" ? "customReason" : "learningReason")).trim() || undefined,
      });
      if (error) {
        setError(error.message ?? "Could not create your account. Please try again.");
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
    <main className="mx-auto w-full max-w-xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-950">Create your account</h1>
      <p className="mt-3 text-slate-600">Tell us a little about yourself and what you want to build.</p>
      <form className="mt-8 space-y-5" method="post" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-slate-700">
          Name
          <input className={inputClass} name="name" autoComplete="name" maxLength={200} required />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Email
          <input className={inputClass} name="email" type="email" autoComplete="email" maxLength={255} required />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Password
          <input className={inputClass} name="password" type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={passwordTooShort} aria-describedby="password-hint" required />
          <span id="password-hint" aria-live="polite" className={`mt-1 block font-normal ${passwordTooShort ? "text-red-700" : "text-slate-500"}`}>
            {passwordTooShort ? "Password must be at least 8 characters." : "At least 8 characters."}
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Age
          <input className={inputClass} name="age" type="number" min="1" max="150" step="1" required />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Industry
          <select className={inputClass} name="industry" value={industryChoice} onChange={(event) => setIndustryChoice(event.target.value)} required>
            <option value="">Select an option</option>
            <option value="Tech">Technology</option>
            <option value="Business">Business</option>
            <option value="Educational">Education</option>
            <option value="Medical">Medical</option>
            <option value="Student">Student</option>
            <option value="other">Other</option>
          </select>
        </label>
        {industryChoice === "other" && (
          <label className="block text-sm font-semibold text-slate-700">
            Your industry
            <input className={inputClass} name="customIndustry" maxLength={120} required />
          </label>
        )}
        <label className="block text-sm font-semibold text-slate-700">
          Why do you want to learn AI building? <span className="font-normal text-slate-500">(optional)</span>
          <select className={inputClass} name="learningReason" value={reasonChoice} onChange={(event) => setReasonChoice(event.target.value)}>
            <option value="">Select an option</option>
            <option value="Advance in my current career">Advance in my current career</option>
            <option value="Change careers">Change careers</option>
            <option value="Build personal projects">Build personal projects</option>
            <option value="Start or grow a business">Start or grow a business</option>
            <option value="Explore AI out of curiosity">Explore AI out of curiosity</option>
            <option value="other">Other</option>
          </select>
        </label>
        {reasonChoice === "other" && (
          <label className="block text-sm font-semibold text-slate-700">
            Your reason for learning
            <textarea className={`${inputClass} min-h-28`} name="customReason" maxLength={1000} required />
          </label>
        )}
        {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
        <button className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white disabled:opacity-60" type="submit" disabled={submitting || password.length < MIN_PASSWORD_LENGTH}>
          {submitting ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-sm text-slate-600">
        Already have an account? <Link className="font-semibold text-indigo-700 underline" href="/sign-in">Sign in</Link>
      </p>
    </main>
  );
}
