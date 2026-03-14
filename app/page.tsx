import { DashboardPreview } from "@/components/dashboard-preview";
import { KpiCard } from "@/components/kpi-card";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { getDashboardStats, getRecentCases, universities } from "@/lib/mock-data";

const stats = getDashboardStats();
const recentCases = getRecentCases(5);
const featuredUniversities = universities.slice(0, 4);

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="hero-panel overflow-hidden">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr]">
          <div className="space-y-5">
            <StatusBadge variant="verified">জাতীয় শিক্ষা গোয়েন্দা সিস্টেম</StatusBadge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
                বিদেশি ভর্তি যাচাইয়ের জন্য বাংলাদেশ-কেন্দ্রিক স্মার্ট সিদ্ধান্ত সহায়ক প্ল্যাটফর্ম
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                ভর্তি চিঠি, বিশ্ববিদ্যালয় এবং এডুকেশন এজেন্টের ঝুঁকি একসাথে বিশ্লেষণ করে দ্রুত
                সরকারি সিদ্ধান্ত নিতে এই MVP ড্যাশবোর্ড প্রস্তুত করা হয়েছে।
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <KpiCard label="মোট যাচাই" value={stats.totalVerifications.toLocaleString("en-US")} tone="teal" />
              <KpiCard label="যাচাইকৃত বিশ্ববিদ্যালয়" value={stats.verifiedUniversities.toString()} tone="emerald" />
              <KpiCard label="ফ্ল্যাগড এজেন্ট" value={stats.flaggedAgents.toString()} tone="amber" />
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SectionCard
          title="সাম্প্রতিক যাচাই অনুরোধ"
          description="সর্বশেষ কেসগুলোর অবস্থা এক নজরে"
        >
          <div className="space-y-3">
            {recentCases.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-white/70 bg-white/80 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm text-slate-500">{item.id}</p>
                  <h3 className="text-lg font-medium text-slate-900">{item.studentName}</h3>
                  <p className="text-sm text-slate-600">
                    {item.universityName} • {item.country}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge variant={item.verificationStatus}>{item.verificationLabelBn}</StatusBadge>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    ঝুঁকি স্কোর {item.riskScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="বিশ্ববিদ্যালয় ইন্টেলিজেন্স"
          description="সরকারি অগ্রাধিকার তালিকার নমুনা"
        >
          <div className="space-y-3">
            {featuredUniversities.map((university) => (
              <div
                key={university.id}
                className="rounded-2xl border border-white/70 bg-white/85 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium text-slate-900">{university.name}</h3>
                    <p className="text-sm text-slate-600">
                      {university.country} • {university.city}
                    </p>
                  </div>
                  <StatusBadge variant={university.status}>{university.statusLabelBn}</StatusBadge>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
                  <span className="rounded-full bg-slate-100 px-3 py-1">
                    র‍্যাংকিং {university.globalRank}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">
                    পার্টনারশিপ {university.partnershipLevelBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </div>
  );
}
