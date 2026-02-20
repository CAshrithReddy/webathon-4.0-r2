import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4">
      <div className="glass-card w-full max-w-md rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Student Pocket
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Open the dashboard to view Tasks, Wallet, and Profile.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-600 dark:hover:bg-slate-500"
        >
          Open Dashboard
        </Link>
      </div>
    </div>
  );
}
