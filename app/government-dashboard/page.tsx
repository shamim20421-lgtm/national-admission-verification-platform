import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { getDashboardStats, verificationCases } from "@/lib/mock-data";

const stats = getDashboardStats();

const suspiciousCases = [...verificationCases]
  .filter((item) => item.verificationStatus === "suspicious")
  .sort((a, b) => b.riskScore - a.riskScore);

const reviewCases = verificationCases.filter((item) => item.verificationStatus === "needs_review");
const verifiedCases = verificationCases.filter((item) => item.verificationStatus === "verified");
const averageRisk = Math.round(
  verificationCases.reduce((total, item) => total + item.riskScore, 0) / verificationCases.length,
);

const trendMap = verificationCases.reduce<Record<string, { total: number; suspicious: number; verified: number }>>(
  (acc, item) => {
    const month = item.issueDate.slice(0, 7);
    if (!acc[month]) {
      acc[month] = { total: 0, suspicious: 0, verified: 0 };
    }

    acc[month].total += 1;

    if (item.verificationStatus === "suspicious") {
      acc[month].suspicious += 1;
    }

    if (item.verificationStatus === "verified") {
      acc[month].verified += 1;
    }

    return acc;
  },
  {},
);

const trendRows = Object.entries(trendMap)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([month, values]) => ({
    month,
    label:
      month === "2026-01" ? "জানুয়ারি ২০২৬" : month === "2026-02" ? "ফেব্রুয়ারি ২০২৬" : month,
    ...values,
  }));

const maxTrendTotal = Math.max(...trendRows.map((item) => item.total));

export default function GovernmentDashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="মন্ত্রণালয় পর্যবেক্ষণ"
        title="Government Dashboard"
        description="কেন্দ্রীয়ভাবে verification volume, suspicious activity এবং operational trends পর্যবেক্ষণের জন্য executive control view।"
      />

      <section className="hero-panel overflow-hidden">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <StatusBadge variant="verified">ন্যাশনাল কন্ট্রোল ভিউ</StatusBadge>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">
              উচ্চ-ঝুঁকির কেস, যাচাই প্রবণতা এবং ফ্ল্যাগড সিগন্যাল এক স্ক্রিনে
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              এই ড্যাশবোর্ডটি policy team, foreign admission cell এবং monitoring কর্মকর্তাদের জন্য
              prioritised case intelligence দেখায়।
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <KpiCard label="মোট যাচাই" value={stats.totalVerifications.toString()} tone="teal" />
            <KpiCard label="যাচাইকৃত কেস" value={verifiedCases.length.toString()} tone="emerald" />
            <KpiCard label="রিভিউ কিউ" value={reviewCases.length.toString()} tone="amber" />
            <KpiCard label="গড় রিস্ক স্কোর" value={averageRisk.toString()} tone="slate" />
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total verifications" value={stats.totalVerifications.toString()} tone="teal" />
        <KpiCard label="Verified universities" value={stats.verifiedUniversities.toString()} tone="emerald" />
        <KpiCard label="Suspicious letters" value={stats.suspiciousLetters.toString()} tone="rose" />
        <KpiCard label="Flagged agents" value={stats.flaggedAgents.toString()} tone="amber" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <SectionCard
          title="Verification Trends"
          description="মাসভিত্তিক volume এবং verified বনাম suspicious outcome snapshot"
        >
          <div className="space-y-4">
            {trendRows.map((row) => (
              <div key={row.month} className="rounded-[1.5rem] border border-slate-200 bg-white/85 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-slate-900">{row.label}</p>
                    <p className="text-sm text-slate-500">মোট কেস {row.total}</p>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                      Verified {row.verified}
                    </span>
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-rose-700">
                      Suspicious {row.suspicious}
                    </span>
                  </div>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#0f766e,#14b8a6)]"
                    style={{ width: `${(row.total / maxTrendTotal) * 100}%` }}
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <TrendMetric label="ভেরিফায়েড রেট" value={`${Math.round((row.verified / row.total) * 100)}%`} />
                  <TrendMetric label="সন্দেহজনক রেট" value={`${Math.round((row.suspicious / row.total) * 100)}%`} />
                  <TrendMetric label="কিউ লোড" value={row.total >= 12 ? "উচ্চ" : "মধ্যম"} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Suspicious Case Table"
          description="তাৎক্ষণিক follow-up এবং inter-agency escalation-এর জন্য top suspicious cases"
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white/90">
            <div className="grid grid-cols-[1.1fr_1.25fr_0.8fr_0.6fr] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs uppercase tracking-[0.18em] text-slate-500">
              <span>শিক্ষার্থী</span>
              <span>প্রতিষ্ঠান ও এজেন্ট</span>
              <span>অবস্থা</span>
              <span>স্কোর</span>
            </div>

            <div className="divide-y divide-slate-200">
              {suspiciousCases.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 px-4 py-4 md:grid-cols-[1.1fr_1.25fr_0.8fr_0.6fr]"
                >
                  <div>
                    <p className="font-medium text-slate-900">{item.studentName}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.id}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.issueDate}</p>
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">{item.universityName}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.agentName}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.country}</p>
                  </div>

                  <div className="space-y-2">
                    <StatusBadge variant={item.verificationStatus}>{item.verificationLabelBn}</StatusBadge>
                    <p className="text-sm leading-7 text-slate-600">{item.analystNoteBn}</p>
                  </div>

                  <div className="flex items-start md:justify-end">
                    <div className="rounded-2xl bg-rose-50 px-4 py-3 text-right">
                      <p className="text-xs uppercase tracking-[0.18em] text-rose-500">Risk</p>
                      <p className="mt-1 text-2xl font-semibold text-rose-700">{item.riskScore}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function TrendMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
