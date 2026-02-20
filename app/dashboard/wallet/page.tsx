export default function WalletPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 md:text-3xl">
        Wallet
      </h1>
      <div className="glass-card max-w-md rounded-2xl p-6 shadow-lg">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Balance
        </p>
        <p className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">
          — —
        </p>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Wallet data will load here. No API connected yet.
        </p>
      </div>
      <div className="glass-card rounded-2xl p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
          Recent Transactions
        </h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-lg border border-white/20 bg-white/10 px-4 py-3 dark:border-slate-500/20 dark:bg-slate-500/10"
            >
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-300">
                  Transaction {i}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  — —
                </p>
              </div>
              <span className="font-semibold text-green-600 dark:text-green-400">
                +100
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
