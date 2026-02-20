export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 md:text-3xl">
        Dashboard
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="glass-card rounded-2xl p-6 shadow-lg transition hover:shadow-xl"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Card {i}
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-800 dark:text-slate-200">
              —
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
