import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link className="font-semibold tracking-tight text-slate-950" href="/">
          AI Builder Academy
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-slate-700" aria-label="Primary navigation">
          <a href="/dashboard">Dashboard</a>
          <a href="/tutor">Tutor</a>
          <a href="/sign-in">Sign in</a>
        </nav>
      </div>
    </header>
  );
}
