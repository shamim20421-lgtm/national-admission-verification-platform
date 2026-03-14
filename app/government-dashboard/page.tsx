import Link from "next/link";
import { DashboardTable } from "@/components/dashboard-table";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/risk-badge";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import {
  getCountryWiseApplicationTrend,
  getDashboardStats,
  getMonthlyVerificationTrend,
  getRecentApplications,
  getSupportReadinessBreakdown,
  studentApplications,
} from "@/lib/mock-data";

const stats = getDashboardStats();
const recentApplications = getRecentApplications(6);
const suspiciousApplications = studentApplications
  .filter((item) => item.verificationStatus === "suspicious")
  .sort((a, b) => b.riskScore - a.riskScore);
const countryTrend = getCountryWiseApplicationTrend();
const readinessBreakdown = getSupportReadinessBreakdown();
const monthlyTrend = getMonthlyVerificationTrend();
const maxMonthly = Math.max(...monthlyTrend.map((item) => item.total));

export default function GovernmentDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="মন্ত্রণালয় পর্যবেক্ষণ"
        title="সরকারি ড্যাশবোর্ড"
        description="Total applications, suspicious activity, finance readiness এবং country-wise trends একসাথে পর্যবেক্ষণের executive view।"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <KpiCard label="মোট আবেদন" value={stats.totalApplications.toString()} tone="teal" />
        <KpiCard label="যাচাইকৃত বিশ্ববিদ্যালয়" value={stats.verifiedUniversities.toString()} tone="emerald" />
        <KpiCard label="সন্দেহজনক চিঠি" value={stats.suspiciousLetters.toString()} tone="rose" />
        <KpiCard label="ফ্ল্যাগড এজেন্ট" value={stats.flaggedAgents.toString()} tone="amber" />
        <KpiCard label="আর্থিকভাবে উপযুক্ত কেস" value={stats.financeEligibleCases.toString()} tone="emerald" />
        <KpiCard label="ম্যানুয়াল রিভিউ কেস" value={stats.manualReviewCases.toString()} tone="slate" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard title="সাম্প্রতিক যাচাই কেস" description="result view-এ click-through drilldown">
          <div className="space-y-3">
            {recentApplications.map((item) => (
              <Link
                key={item.id}
                href={`/verification-result?id=${item.id}`}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/90 p-4 transition hover:-translate-y-0.5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm text-slate-500">{item.id}</p>
                  <h3 className="text-lg font-medium text-slate-900">{item.studentName}</h3>
                  <p className="text-sm text-slate-600">
                    {item.universityName} • {item.country}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge variant={item.verificationStatus}>
                    {item.verificationStatus === "verified"
                      ? "যাচাইকৃত"
                      : item.verificationStatus === "suspicious"
                        ? "সন্দেহজনক"
                        : "রিভিউ প্রয়োজন"}
                  </StatusBadge>
                  <RiskBadge score={item.riskScore} />
                </div>
              </Link>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Support-readiness breakdown" description="আর্থিক review recommendation distribution">
          <div className="space-y-4">
            {readinessBreakdown.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/90 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-base font-medium text-slate-900">{item.label}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {item.total} কেস
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="সন্দেহজনক আবেদন টেবিল" description="তাৎক্ষণিক escalation প্রয়োজন এমন কেস">
          <DashboardTable headers={["শিক্ষার্থী", "প্রতিষ্ঠান", "অবস্থা", "স্কোর"]}>
            {suspiciousApplications.map((item) => (
              <Link
                key={item.id}
                href={`/verification-result?id=${item.id}`}
                className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-slate-50 md:grid-cols-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{item.studentName}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.id}</p>
                </div>
                <div>
                  <p className="font-medium text-slate-900">{item.universityName}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.agentName}</p>
                </div>
                <div className="space-y-2">
                  <StatusBadge variant="suspicious">সন্দেহজনক</StatusBadge>
                  <p className="text-sm leading-7 text-slate-600">{item.financeEligibility}</p>
                </div>
                <div className="md:text-right">
                  <RiskBadge score={item.riskScore} />
                </div>
              </Link>
            ))}
          </DashboardTable>
        </SectionCard>

        <SectionCard title="দেশভিত্তিক আবেদন প্রবণতা" description="application volume ও finance-eligible split">
          <div className="space-y-4">
            {countryTrend.map((item) => (
              <div key={item.country} className="rounded-[1.5rem] border border-slate-200 bg-white/85 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-slate-900">{item.country}</p>
                    <p className="text-sm text-slate-500">মোট আবেদন {item.total}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-700">
                    Eligible {item.financeEligible}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="মাসভিত্তিক যাচাই প্রবণতা" description="verified বনাম suspicious outcome summary">
        <div className="grid gap-4 md:grid-cols-2">
          {monthlyTrend.map((item) => (
            <div key={item.month} className="rounded-[1.5rem] border border-slate-200 bg-white/90 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-base font-semibold text-slate-900">{item.label}</p>
                  <p className="text-sm text-slate-500">মোট যাচাই {item.total}</p>
                </div>
                <div className="flex gap-2 text-sm">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                    যাচাইকৃত {item.verified}
                  </span>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-700">
                    সন্দেহজনক {item.suspicious}
                  </span>
                </div>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#0f766e,#14b8a6)]"
                  style={{ width: `${(item.total / maxMonthly) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
