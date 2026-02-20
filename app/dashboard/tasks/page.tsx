export default function TasksPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 md:text-3xl">
        Tasks
      </h1>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-6 shadow-lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                  Task {i}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Task description will appear here. No API connected yet.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    Category
                  </span>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    Easy
                  </span>
                </div>
              </div>
              <div className="ml-4 text-right">
                <p className="text-lg font-bold text-slate-800 dark:text-slate-100">100</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">coins</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
