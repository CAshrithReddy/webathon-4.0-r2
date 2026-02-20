export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 md:text-3xl">
        Profile
      </h1>
      <div className="glass-card max-w-2xl rounded-2xl p-6 shadow-lg">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="h-20 w-20 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
              —
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              —
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Profile data will load here. No API connected yet.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-white/20 bg-white/10 p-4 dark:border-slate-500/20 dark:bg-slate-500/10">
            <p className="text-sm text-slate-500 dark:text-slate-400">XP</p>
            <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">—</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-white/10 p-4 dark:border-slate-500/20 dark:bg-slate-500/10">
            <p className="text-sm text-slate-500 dark:text-slate-400">Level</p>
            <p className="mt-1 text-2xl font-bold text-slate-800 dark:text-slate-100">—</p>
          </div>
        </div>
      </div>
    </div>
  );
}
