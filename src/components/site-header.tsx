import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-20 max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link className="font-semibold tracking-tight text-slate-950" href="/">
          AI Builder Academy
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700" aria-label="Primary navigation">
          <a href="/dashboard">Dashboard</a>
          <a href="/tutor">Tutor</a>
          <Link href="/sign-in">Login/Sign-up</Link>
        </nav>
      </div>
    </header>
  );
}
