"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/risk-badge";
import { SearchFilterToolbar } from "@/components/search-filter-toolbar";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { agents } from "@/lib/mock-data";

export default function AgentVerificationPage() {
  const [query, setQuery] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return agents.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(normalized) ||
        item.city.toLowerCase().includes(normalized) ||
        item.specialty.toLowerCase().includes(normalized);
      const matchesRisk = riskFilter === "all" || item.riskLevelBn === riskFilter;
      const matchesStatus = statusFilter === "all" || item.verificationStatus === statusFilter;
      return matchesQuery && matchesRisk && matchesStatus;
    });
  }, [query, riskFilter, statusFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="এজেন্ট স্ক্রিনিং"
        title="এজেন্ট যাচাই"
        description="লাইসেন্স অবস্থা, অভিযোগের সংখ্যা, ঝুঁকি এবং verification profileসহ mock agent database।"
      />

      <SearchFilterToolbar
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="এজেন্টের নাম, শহর বা specialization লিখুন"
        resultCount={filtered.length}
        filters={[
          {
            label: "ঝুঁকির স্তর",
            value: riskFilter,
            onChange: setRiskFilter,
            options: [
              { label: "সব স্তর", value: "all" },
              { label: "নিম্ন", value: "নিম্ন" },
              { label: "মধ্যম", value: "মধ্যম" },
              { label: "উচ্চ", value: "উচ্চ" },
            ],
          },
          {
            label: "ভেরিফিকেশন স্ট্যাটাস",
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: "সব অবস্থা", value: "all" },
              { label: "যাচাইকৃত", value: "verified" },
              { label: "মনিটরড", value: "monitored" },
              { label: "রিভিউ প্রয়োজন", value: "needs_review" },
            ],
          },
        ]}
      />

      <SectionCard title="এজেন্ট তালিকা" description="লোকাল search এবং filters সহ">
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {item.city} • {item.specialty}
                  </p>
                </div>
                <StatusBadge variant={item.verificationStatus}>{item.verificationStatusBn}</StatusBadge>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Info label="লাইসেন্স স্ট্যাটাস" value={item.licenseStatusBn} />
                <Info label="লাইসেন্স আইডি" value={item.licenseId} />
                <Info label="অভিযোগের সংখ্যা" value={item.complaintCount.toString()} />
                <Info label="ঝুঁকির স্তর" value={item.riskLevelBn} />
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">{item.monitoringNoteBn}</p>
              <div className="mt-4">
                <RiskBadge score={item.riskScore} />
              </div>
            </div>
          ))}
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
