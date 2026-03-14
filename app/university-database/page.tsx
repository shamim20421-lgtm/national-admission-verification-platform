"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/risk-badge";
import { SearchFilterToolbar } from "@/components/search-filter-toolbar";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { countries, universities } from "@/lib/mock-data";

export default function UniversityDatabasePage() {
  const [query, setQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return universities.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(normalized) ||
        item.country.toLowerCase().includes(normalized) ||
        item.city.toLowerCase().includes(normalized);
      const matchesCountry = countryFilter === "all" || item.country === countryFilter;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      return matchesQuery && matchesCountry && matchesStatus;
    });
  }, [countryFilter, query, statusFilter]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="রেফারেন্স ডেটাবেস"
        title="বিশ্ববিদ্যালয় ডেটাবেস"
        description="স্বীকৃতি, ঝুঁকি এবং অফিসিয়াল ওয়েবসাইটসহ mock foreign university তালিকা অনুসন্ধান করুন।"
      />

      <SearchFilterToolbar
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="বিশ্ববিদ্যালয়ের নাম, দেশ বা শহর লিখুন"
        resultCount={filtered.length}
        filters={[
          {
            label: "দেশ",
            value: countryFilter,
            onChange: setCountryFilter,
            options: [{ label: "সব দেশ", value: "all" }, ...countries.map((item) => ({ label: item, value: item }))],
          },
          {
            label: "স্ট্যাটাস",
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

      <SectionCard title="বিশ্ববিদ্যালয় তালিকা" description="presentation-ready search and filter view">
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {item.city}, {item.country}
                  </p>
                </div>
                <StatusBadge variant={item.status}>{item.statusLabelBn}</StatusBadge>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">{item.accreditation}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Info label="অফিশিয়াল ওয়েবসাইট" value={item.officialWebsite} />
                <Info label="রিকগনিশন" value={item.recognitionBn} />
                <Info label="পার্টনারশিপ" value={item.partnershipLevelBn} />
                <Info label="ঝুঁকির স্তর" value={item.riskLevelBn} />
              </div>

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
      <p className="mt-2 text-sm font-medium break-all text-slate-900">{value}</p>
    </div>
  );
}
