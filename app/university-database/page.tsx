"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { universities } from "@/lib/mock-data";

export default function UniversityDatabasePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return universities.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.country.toLowerCase().includes(normalized) ||
        item.city.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="রেফারেন্স ডেটাবেস"
        title="University Database"
        description="মক বিশ্ববিদ্যালয় তালিকা থেকে দ্রুত অনুসন্ধান করুন।"
      />

      <SectionCard title="বিশ্ববিদ্যালয় অনুসন্ধান" description="নাম, দেশ অথবা শহর দিয়ে search করুন">
        <div className="space-y-5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="উদাহরণ: Toronto, UK, Melbourne"
            className="search-input"
          />

          <div className="grid gap-4 lg:grid-cols-2">
            {filtered.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 bg-white/90 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-medium text-slate-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.city}, {item.country}
                    </p>
                  </div>
                  <StatusBadge variant={item.status}>{item.statusLabelBn}</StatusBadge>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Info label="গ্লোবাল র‍্যাংক" value={item.globalRank.toString()} />
                  <Info label="রিকগনিশন" value={item.recognitionBn} />
                  <Info label="পার্টনারশিপ" value={item.partnershipLevelBn} />
                  <Info label="রিস্ক স্কোর" value={item.riskScore.toString()} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}
