import Link from "next/link";
import { DashboardPreview } from "@/components/dashboard-preview";
import { KpiCard } from "@/components/kpi-card";
import { RiskBadge } from "@/components/risk-badge";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import {
  getDashboardStats,
  getRecentApplications,
  getSupportReadinessBreakdown,
  studentApplications,
  universities,
} from "@/lib/mock-data";

const stats = getDashboardStats();
const recentApplications = getRecentApplications(5);
const readinessBreakdown = getSupportReadinessBreakdown();
const featuredUniversities = universities.slice(0, 4);
const financeHighlights = studentApplications
  .filter((item) => item.financeEligibility === "প্রাথমিক ব্যাংক রিভিউ-এর জন্য উপযুক্ত")
  .slice(0, 3);

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="hero-panel overflow-hidden">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="space-y-5">
            <StatusBadge variant="verified">জাতীয় ভর্তি যাচাই ও ইন্টেলিজেন্স সিস্টেম</StatusBadge>
            <div className="space-y-4">
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
                বিদেশি ভর্তি যাচাই, ঝুঁকি বিশ্লেষণ এবং প্রাথমিক আর্থিক উপযুক্ততা রিভিউয়ের জন্য
                সমন্বিত Bangla-first GovTech প্ল্যাটফর্ম
              </h1>
              <p className="max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
                ভর্তি চিঠি, বিশ্ববিদ্যালয়, এজেন্ট এবং আর্থিক readiness একত্রে মূল্যায়ন করে ICT
                Division demo-ready workflow উপস্থাপন করা হয়েছে।
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <KpiCard label="মোট আবেদন" value={stats.totalApplications.toString()} tone="teal" />
              <KpiCard label="আর্থিকভাবে উপযুক্ত" value={stats.financeEligibleCases.toString()} tone="emerald" />
              <KpiCard label="ম্যানুয়াল রিভিউ" value={stats.manualReviewCases.toString()} tone="amber" />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/student-verification" className="primary-button">
                আবেদন যাচাই শুরু করুন
              </Link>
              <Link
                href="/finance-eligibility-dashboard"
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
              >
                আর্থিক উপযুক্ততা দেখুন
              </Link>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="সাম্প্রতিক আবেদন যাচাই" description="নতুন কেসে দ্রুত drill-down করার জন্য">
          <div className="space-y-3">
            {recentApplications.map((item) => (
              <Link
                key={item.id}
                href={`/verification-result?id=${item.id}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/70 bg-white/80 p-4 transition hover:-translate-y-0.5 md:flex-row md:items-center md:justify-between"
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

        <SectionCard title="আর্থিক readiness snapshot" description="শুধু review/recommendation উদ্দেশ্যে">
          <div className="space-y-4">
            {readinessBreakdown.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/70 bg-white/85 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-base font-medium text-slate-900">{item.label}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {item.total} কেস
                  </span>
                </div>
              </div>
            ))}

            <div className="rounded-[1.75rem] bg-slate-950 p-5 text-white">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-300">ফাইন্যান্স ওয়াচলিস্ট</p>
              <div className="mt-4 space-y-3">
                {financeHighlights.map((item) => (
                  <div key={item.id} className="rounded-2xl bg-white/10 p-4">
                    <p className="font-medium">{item.studentName}</p>
                    <p className="mt-1 text-sm text-slate-200">
                      {item.suggestedSupportPath} • {item.indicativeSupportLevel}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard title="বিশ্ববিদ্যালয় ইন্টেলিজেন্স" description="সরকারি reference তালিকার হাইলাইট">
          <div className="space-y-3">
            {featuredUniversities.map((university) => (
              <div key={university.id} className="rounded-2xl border border-white/70 bg-white/85 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium text-slate-900">{university.name}</h3>
                    <p className="text-sm text-slate-600">
                      {university.country} • {university.city}
                    </p>
                  </div>
                  <StatusBadge variant={university.status}>{university.statusLabelBn}</StatusBadge>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{university.accreditation}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="প্ল্যাটফর্ম মডিউল" description="demo flow-এর প্রধান কাজগুলো">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "আবেদন যাচাই",
              "বিশ্ববিদ্যালয় যাচাই",
              "এজেন্ট যাচাই",
              "আর্থিক উপযুক্ততা",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-white/90 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{item}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Mock intelligence, স্থানীয় filters এবং presentation-ready insights সহ।
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
