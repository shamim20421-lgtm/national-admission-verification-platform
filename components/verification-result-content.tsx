"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { FinanceReadinessCard } from "@/components/finance-readiness-card";
import { KpiCard } from "@/components/kpi-card";
import { RiskBadge } from "@/components/risk-badge";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { VerificationSummaryCard } from "@/components/verification-summary-card";
import {
  Agent,
  University,
  calculateNetNeed,
  evaluateApplicationInput,
  formatCurrency,
  getAgentByName,
  getApplicationById,
  getLetterStatusDescription,
  getLetterStatusLabel,
  getStatusLabel,
  getUniversityByName,
} from "@/lib/mock-data";

export function VerificationResultContent() {
  const searchParams = useSearchParams();
  const applicationId = searchParams.get("id");

  const application = useMemo(() => {
    const existing = getApplicationById(applicationId);
    if (existing) {
      return existing;
    }

    return evaluateApplicationInput({
      studentName: searchParams.get("student") ?? "নতুন আবেদন",
      universityName: searchParams.get("university") ?? "University of Toronto",
      country: searchParams.get("country") ?? "Canada",
      programName: searchParams.get("program") ?? "Master of Data Science",
      tuitionAmount: Number(searchParams.get("tuition") ?? 0),
      scholarshipAmount: Number(searchParams.get("scholarship") ?? 0),
      programDurationMonths: Number(searchParams.get("duration") ?? 12),
      academicScore: Number(searchParams.get("score") ?? 0),
      guardianIncomeRange: searchParams.get("income") ?? "৳৮০,০০০ - ৳১,২০,০০০",
      agentName: searchParams.get("agent") ?? "Global Reach Bangladesh",
      admissionLetterFileName: searchParams.get("file") ?? undefined,
    });
  }, [applicationId, searchParams]);

  const university = useMemo<University | null>(
    () => getUniversityByName(application.universityName),
    [application.universityName],
  );
  const agent = useMemo<Agent | null>(() => getAgentByName(application.agentName), [application.agentName]);

  const resultTitle =
    application.verificationStatus === "verified"
      ? "যাচাইকৃত"
      : application.verificationStatus === "suspicious"
        ? "সন্দেহজনক"
        : "রিভিউ প্রয়োজন";

  return (
    <div className="space-y-8">
      <VerificationSummaryCard
        status={application.verificationStatus}
        title={resultTitle}
        description={`${application.studentName} এর আবেদনটির জন্য বিশ্ববিদ্যালয়, admission letter, agent risk এবং আর্থিক readiness একত্রে মূল্যায়ন করা হয়েছে।`}
        riskScore={application.riskScore}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="যাচাই স্ট্যাটাস" value={getStatusLabel(application.verificationStatus)} tone="teal" />
        <KpiCard label="জালিয়াতি / সন্দেহ স্কোর" value={application.riskScore.toString()} tone="rose" />
        <KpiCard label="বিশ্ববিদ্যালয় যাচাই" value={getStatusLabel(application.universityStatus)} tone="emerald" />
        <KpiCard label="এজেন্ট ঝুঁকি" value={getStatusLabel(application.agentStatus)} tone="amber" />
        <KpiCard label="আর্থিক উপযুক্ততা" value={application.financeEligibility} tone="slate" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <SectionCard title="যাচাই বিশ্লেষণ" description="মূল যাচাই ফলাফল ও সিদ্ধান্ত সহায়ক সিগন্যাল">
          <div className="grid gap-4 md:grid-cols-2">
            <ResultTile
              label="১. বিশ্ববিদ্যালয় যাচাই"
              title={university?.statusLabelBn ?? getStatusLabel(application.universityStatus)}
              body={university?.accreditation ?? "বিশ্ববিদ্যালয়ের reference profile পাওয়া যায়নি।"}
              badge={<StatusBadge variant={application.universityStatus}>{getStatusLabel(application.universityStatus)}</StatusBadge>}
            />
            <ResultTile
              label="২. Admission Letter যাচাই"
              title={getLetterStatusLabel(application.admissionLetterStatus)}
              body={getLetterStatusDescription(application.admissionLetterStatus)}
              badge={<StatusBadge variant={application.admissionLetterStatus === "tampered" ? "suspicious" : application.admissionLetterStatus === "review" ? "needs_review" : "verified"}>{getLetterStatusLabel(application.admissionLetterStatus)}</StatusBadge>}
            />
            <ResultTile
              label="৩. এজেন্ট ঝুঁকি বিশ্লেষণ"
              title={agent?.verificationStatusBn ?? getStatusLabel(application.agentStatus)}
              body={agent?.monitoringNoteBn ?? "এজেন্টের অতিরিক্ত তথ্য পাওয়া যায়নি।"}
              badge={<RiskBadge score={agent?.riskScore ?? application.riskScore} />}
            />
            <ResultTile
              label="৪. জালিয়াতি / সন্দেহ স্কোর"
              title={`${application.riskScore} / 100`}
              body={`নেট টিউশন ${formatCurrency(calculateNetNeed(application))} এবং case risk signals একত্রে বিবেচনা করা হয়েছে।`}
              badge={<RiskBadge score={application.riskScore} />}
            />
          </div>
        </SectionCard>

        <SectionCard title="কেস ডিটেইলস" description="review workflow-এর supporting data points">
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <DetailRow label="শিক্ষার্থী" value={application.studentName} />
            <DetailRow label="প্রোগ্রাম" value={application.programName} />
            <DetailRow label="বিশ্ববিদ্যালয়" value={application.universityName} />
            <DetailRow label="দেশ" value={application.country} />
            <DetailRow label="এজেন্ট" value={application.agentName} />
            <DetailRow label="টিউশন" value={formatCurrency(application.tuitionAmount)} />
            <DetailRow label="স্কলারশিপ" value={formatCurrency(application.scholarshipAmount)} />
            <DetailRow label="নেট প্রয়োজন" value={formatCurrency(calculateNetNeed(application))} />
            <DetailRow label="Guardian Income Range" value={application.guardianIncomeRange} />
            <DetailRow label="Academic Score / GPA" value={application.academicScore.toString()} />
            <DetailRow label="Program Duration" value={`${application.programDurationMonths} মাস`} />
            <DetailRow label="ইনটেক" value={application.intake} />
          </div>
        </SectionCard>
      </div>

      <FinanceReadinessCard
        verificationStatus={getStatusLabel(application.verificationStatus)}
        riskScore={application.riskScore}
        financeEligibility={application.financeEligibility}
        suggestedSupportPath={application.suggestedSupportPath}
        indicativeSupportLevel={application.indicativeSupportLevel}
        nextStep={application.nextStep}
      />

      <SectionCard title="পরবর্তী করণীয়" description="review workflow-এর next action recommendation">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">৫. আর্থিক readiness summary</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{application.financeEligibility}</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              {application.suggestedSupportPath} • {application.indicativeSupportLevel}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">৬. পরবর্তী করণীয়</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{application.nextStep}</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{application.analystNoteBn}</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function ResultTile({
  label,
  title,
  body,
  badge,
}: {
  label: string;
  title: string;
  body: string;
  badge: React.ReactNode;
}) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white/95 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">{label}</p>
        {badge}
      </div>
      <p className="mt-3 text-lg font-semibold text-slate-900">{title}</p>
      <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
      <p className="text-slate-500">{label}</p>
      <p className="mt-1 text-base font-medium text-slate-900">{value}</p>
    </div>
  );
}
