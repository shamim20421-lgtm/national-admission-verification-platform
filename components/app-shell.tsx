"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "হোম" },
  { href: "/student-verification", label: "আবেদন যাচাই" },
  { href: "/verification-result", label: "যাচাই ফলাফল" },
  { href: "/university-database", label: "বিশ্ববিদ্যালয় ডেটাবেস" },
  { href: "/agent-verification", label: "এজেন্ট যাচাই" },
  { href: "/government-dashboard", label: "সরকারি ড্যাশবোর্ড" },
  { href: "/finance-eligibility-dashboard", label: "আর্থিক উপযুক্ততা" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="app-grid">
      <aside
        className={`glass-panel fixed inset-y-4 left-4 z-40 flex w-[280px] flex-col rounded-[2rem] p-5 transition-transform duration-300 md:static md:inset-auto md:m-4 md:w-auto ${
          open ? "translate-x-0" : "-translate-x-[120%] md:translate-x-0"
        }`}
      >
        <div className="rounded-[1.75rem] bg-[linear-gradient(135deg,#0f766e,#134e4a)] p-5 text-white">
          <p className="text-sm uppercase tracking-[0.32em] text-teal-100">বাংলাদেশ গভটেক</p>
          <h1 className="mt-3 text-2xl font-semibold leading-tight">
            জাতীয় ভর্তি যাচাই
            <br />
            ও ইন্টেলিজেন্স প্ল্যাটফর্ম
          </h1>
          <p className="mt-3 text-sm leading-7 text-teal-50/85">
            বিদেশি ভর্তি নথি যাচাই, ঝুঁকি বিশ্লেষণ এবং প্রাথমিক আর্থিক উপযুক্ততা রিভিউয়ের জন্য presentation-ready demo platform।
          </p>
        </div>

        <nav className="mt-6 flex-1 space-y-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-slate-900 text-white shadow-lg"
                    : "text-slate-600 hover:bg-white/80 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
          <p className="font-semibold">অপারেশন নোট</p>
          <p className="mt-1">এটি mock data-চালিত MVP। সিদ্ধান্তের আগে manual validation বাধ্যতামূলক।</p>
        </div>
      </aside>

      {open ? (
        <button
          type="button"
          aria-label="close sidebar"
          className="fixed inset-0 z-30 bg-slate-950/20 md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="min-w-0">
        <header className="sticky top-0 z-20 mx-4 mt-4 flex items-center justify-between rounded-[1.75rem] border border-white/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl md:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            মেনু
          </button>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">জাতীয় প্ল্যাটফর্ম</p>
            <p className="text-sm font-medium text-slate-900">Bangla-first ডেমো</p>
          </div>
        </header>

        <main className="min-w-0 p-4 md:p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
