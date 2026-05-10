import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10">
      <section className="w-full rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-slate-950">Register</h1>
        <form className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-950 outline-none focus:border-emerald-700"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-950 outline-none focus:border-emerald-700"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Password
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-950 outline-none focus:border-emerald-700"
            />
          </label>
          <button className="mt-2 rounded-md bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
            Register
          </button>
        </form>
        <p className="mt-5 text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}
