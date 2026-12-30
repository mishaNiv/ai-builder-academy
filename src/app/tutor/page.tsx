"use client";

import { useState } from "react";

export default function TutorPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function askQuestion(event: React.FormEvent) {
    event.preventDefault();
    setAnswer("");
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();
    setAnswer(data.answer);
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <p className="text-sm font-semibold text-indigo-700">Course-aware AI tutor</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">Ask about Course 1</h1>
      <form className="mt-8" onSubmit={askQuestion}>
        <label className="block text-sm font-semibold text-slate-700" htmlFor="question">Your question</label>
        <textarea id="question" className="mt-2 min-h-32 w-full rounded-xl border border-slate-300 p-4" value={question} onChange={(event) => setQuestion(event.target.value)} required />
        <button className="mt-3 rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white" type="submit">Ask tutor</button>
      </form>
      {answer && <section className="mt-8 rounded-xl border border-slate-200 p-5"><p className="font-semibold text-slate-950">Tutor</p><p className="mt-3 leading-7 text-slate-700">{answer}</p></section>}
    </main>
  );
}
