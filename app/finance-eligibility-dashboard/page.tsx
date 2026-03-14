"use client";

import { useMemo, useState } from "react";
import { DashboardTable } from "@/components/dashboard-table";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { SearchFilterToolbar } from "@/components/search-filter-toolbar";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import {
  calculateNetNeed,
  countries,
  formatCurrency,
  getFinanceDashboardStats,
  studentApplications,
} from "@/lib/mock-data";

const financeStats = getFinanceDashboardStats();
const supportPaths = [
  "all",
  "ব্যাংক গ্যারান্টি রিভিউ",
  "শিক্ষা ঋণ রিভিউ",
  "ম্যানুয়াল মূল্যায়ন",
  "ঝুঁকির কারণে স্থগিত",
] as const;

export default function FinanceEligibilityDashboardPage() {
  const [query, setQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [eligibilityFilter, setEligibilityFilter] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return studentApplications.filter((item) => {
      const matchesQuery =
        item.studentName.toLowerCase().includes(normalized) ||
        item.universityName.toLowerCase().includes(normalized) ||
        item.programName.toLowerCase().includes(normalized);
      const matchesCountry = countryFilter === "all" || item.country === countryFilter;
      const matchesEligibility =
        eligibilityFilter === "all" || item.financeEligibility === eligibilityFilter;
      return matchesQuery && matchesCountry && matchesEligibility;
    });
  }, [countryFilter, eligibilityFilter, query]);

  const countryDistribution = useMemo(() => {
    return countries.map((country) => ({
      country,
      total: filtered.filter((item) => item.country === country).length,
    }));
  }, [filtered]);

  const supportPathBreakdown = useMemo(() => {
    return supportPaths
      .filter((item) => item !== "all")
      .map((path) => ({
        path,
        total: filtered.filter((item) => item.suggestedSupportPath === path).length,
      }));
  }, [filtered]);

  const scholarshipAdjustedNeed = useMemo(() => {
    return [...filtered]
      .sort((a, b) => calculateNetNeed(b) - calculateNetNeed(a))
      .slice(0, 6);
  }, [filtered]);

  const universityDemand = useMemo(() => {
    return [...filtered]
      .filter((item) => item.verificationStatus === "verified")
      .sort((a, b) => calculateNetNeed(b) - calculateNetNeed(a))
      .slice(0, 8)
      .map((item) => ({
        universityName: item.universityName,
        studentName: item.studentName,
        verifiedStatus: "যাচাইকৃত",
        netNeed: calculateNetNeed(item),
      }));
  }, [filtered]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="ফাইন্যান্স মডিউল"
        title="আর্থিক উপযুক্ততা ড্যাশবোর্ড"
        description="এই view শুধুমাত্র প্রাথমিক উপযুক্ততা, readiness এবং recommendation দেখায়; এটি final loan approval নয়।"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="মোট finance-reviewed কেস" value={financeStats.totalReviewed.toString()} tone="teal" />
        <KpiCard
          label="প্রাথমিক ব্যাংক রিভিউ উপযুক্ত"
          value={financeStats.preliminaryBankReview.toString()}
          tone="emerald"
        />
        <KpiCard
          label="ম্যানুয়াল রিভিউ প্রয়োজন"
          value={financeStats.manualReviewRequired.toString()}
          tone="amber"
        />
        <KpiCard label="সুপারিশযোগ্য নয়" value={financeStats.notRecommended.toString()} tone="rose" />
      </div>

      <SearchFilterToolbar
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="শিক্ষার্থী, বিশ্ববিদ্যালয় বা প্রোগ্রাম দিয়ে খুঁজুন"
        resultCount={filtered.length}
        filters={[
          {
            label: "দেশ",
            value: countryFilter,
            onChange: setCountryFilter,
            options: [{ label: "সব দেশ", value: "all" }, ...countries.map((item) => ({ label: item, value: item }))],
          },
          {
            label: "আর্থিক উপযুক্ততা",
            value: eligibilityFilter,
            onChange: setEligibilityFilter,
            options: [
              { label: "সব অবস্থা", value: "all" },
              { label: "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত", value: "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত" },
              { label: "অতিরিক্ত ডকুমেন্ট প্রয়োজন", value: "অতিরিক্ত ডকুমেন্ট প্রয়োজন" },
              { label: "ম্যানুয়াল রিভিউ প্রয়োজন", value: "ম্যানুয়াল রিভিউ প্রয়োজন" },
              { label: "সুপারিশযোগ্য নয়", value: "সুপারিশযোগ্য নয়" },
            ],
          },
        ]}
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard title="দেশভিত্তিক বিতরণ" description="filter অনুযায়ী finance-reviewed cases by country">
          <div className="space-y-3">
            {countryDistribution.map((item) => (
              <div key={item.country} className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-900">{item.country}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {item.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="সাপোর্ট পাথ বিভাজন" description="indicative support path অনুযায়ী বিভাজন">
          <div className="space-y-3">
            {supportPathBreakdown.map((item) => (
              <div key={item.path} className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-slate-900">{item.path}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {item.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard title="স্কলারশিপ-সমন্বিত প্রয়োজন" description="নেট টিউশন প্রয়োজন বেশি এমন কেস">
          <div className="space-y-3">
            {scholarshipAdjustedNeed.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="font-medium text-slate-900">{item.studentName}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {item.universityName} • {item.country}
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  নেট প্রয়োজন: {formatCurrency(calculateNetNeed(item))}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="বিশ্ববিদ্যালয়ভিত্তিক verified demand" description="উচ্চ net-need verified cases">
          <div className="space-y-3">
            {universityDemand.map((item) => (
              <div key={`${item.universityName}-${item.studentName}`} className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <p className="font-medium text-slate-900">{item.universityName}</p>
                <p className="mt-1 text-sm text-slate-600">{item.studentName}</p>
                <p className="mt-2 text-sm text-slate-700">
                  {item.verifiedStatus} • {formatCurrency(item.netNeed)}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="ফাইন্যান্স রিভিউ টেবিল" description="local filtersসহ বিস্তারিত readiness তালিকা">
        <DashboardTable headers={["শিক্ষার্থী", "প্রোগ্রাম", "উপযুক্ততা", "সাপোর্ট পাথ"]}>
          {filtered.map((item) => (
            <div key={item.id} className="grid grid-cols-1 gap-4 px-4 py-4 md:grid-cols-4">
              <div>
                <p className="font-medium text-slate-900">{item.studentName}</p>
                <p className="mt-1 text-sm text-slate-500">{item.country}</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">{item.programName}</p>
                <p className="mt-1 text-sm text-slate-600">{item.universityName}</p>
              </div>
              <div className="space-y-2">
                <StatusBadge
                  variant={
                    item.financeEligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত"
                      ? "verified"
                      : item.financeEligibility === "সুপারিশযোগ্য নয়"
                        ? "suspicious"
                        : "needs_review"
                  }
                >
                  {item.financeEligibility}
                </StatusBadge>
                <p className="text-sm text-slate-600">{item.indicativeSupportLevel}</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">{item.suggestedSupportPath}</p>
                <p className="mt-1 text-sm text-slate-600">{item.nextStep}</p>
              </div>
            </div>
          ))}
        </DashboardTable>
      </SectionCard>
    </div>
  );
}
