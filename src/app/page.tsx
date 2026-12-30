export default function Home() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-6 py-16">
      <section className="max-w-3xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-700">
          Learn by building
        </p>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-slate-950 sm:text-7xl">
          Become an AI-native builder.
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-slate-600">
          Practical courses for understanding, building, and shipping useful AI-powered applications.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a className="rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white" href="/dashboard">
            Explore the course
          </a>
          <a className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-900" href="/sign-up">
            Create account
          </a>
        </div>
      </section>
    </main>
  );
}
