"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const mobileNavItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/tasks", label: "Tasks" },
  { href: "/dashboard/wallet", label: "Wallet" },
  { href: "/dashboard/profile", label: "Profile" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav className="glass-navbar fixed top-0 left-0 right-0 z-30 h-16 border-b border-white/10 dark:border-slate-500/20">
        <div className="flex h-full items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="glass flex h-10 w-10 items-center justify-center rounded-xl md:hidden"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100 md:text-xl">
              Student Pocket
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <div className="h-8 w-8 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">User</span>
            </div>
          </div>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="glass-sidebar fixed left-0 top-16 z-40 w-full border-b border-white/10 p-4 dark:border-slate-500/20 md:hidden">
          <nav className="space-y-2">
            {mobileNavItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/60 text-slate-900 dark:bg-slate-500/30 dark:text-white"
                      : "text-slate-600 hover:bg-white/30 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-500/20 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
