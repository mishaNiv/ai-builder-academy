export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-950">Create account</h1>
      <form className="mt-8 space-y-4">
        <label className="block text-sm font-semibold text-slate-700">Name<input className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" name="name" /></label>
        <label className="block text-sm font-semibold text-slate-700">Email<input className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" type="email" name="email" /></label>
        <label className="block text-sm font-semibold text-slate-700">Password<input className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3" type="password" name="password" /></label>
        <button className="w-full rounded-lg bg-slate-950 px-4 py-3 font-semibold text-white" type="submit">Create account</button>
      </form>
    </main>
  );
}
