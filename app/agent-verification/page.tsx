"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { agents } from "@/lib/mock-data";

export default function AgentVerificationPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return agents.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.city.toLowerCase().includes(normalized) ||
        item.specialty.toLowerCase().includes(normalized),
    );
  }, [query]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="এজেন্ট রিস্ক স্ক্রিনিং"
        title="Agent Verification"
        description="মক এডুকেশন এজেন্টদের লাইসেন্স, ঝুঁকি ও কমপ্লায়েন্স অবস্থা খুঁজুন।"
      />

      <SectionCard title="এজেন্ট অনুসন্ধান" description="নাম, শহর বা specialization দিয়ে filter করুন">
        <div className="space-y-5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="উদাহরণ: Dhaka, Canada, Global Reach"
            className="search-input"
          />

          <div className="grid gap-4 xl:grid-cols-2">
            {filtered.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 bg-white/90 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-medium text-slate-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.city} • {item.specialty}
                    </p>
                  </div>
                  <StatusBadge variant={item.status}>{item.statusLabelBn}</StatusBadge>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Info label="লাইসেন্স অবস্থা" value={item.licenseStatusBn} />
                  <Info label="ঝুঁকি ব্যান্ড" value={item.riskBandBn} />
                  <Info label="লাইসেন্স আইডি" value={item.licenseId} />
                  <Info label="রিস্ক স্কোর" value={item.riskScore.toString()} />
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.monitoringNoteBn}</p>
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
