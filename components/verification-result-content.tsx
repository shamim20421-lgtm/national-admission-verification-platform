"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { KpiCard } from "@/components/kpi-card";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { agents, universities, verificationCases } from "@/lib/mock-data";

const scoreLabel = (score: number) => {
  if (score >= 75) return "উচ্চ ঝুঁকি";
  if (score >= 45) return "মধ্যম ঝুঁকি";
  return "নিম্ন ঝুঁকি";
};

export function VerificationResultContent() {
  const searchParams = useSearchParams();
  const student = searchParams.get("student") ?? "সাবমিটেড কেস";
  const university = searchParams.get("university") ?? universities[0]?.name ?? "";
  const country = searchParams.get("country") ?? universities[0]?.country ?? "";
  const agent = searchParams.get("agent") ?? agents[0]?.name ?? "";
  const file = searchParams.get("file") ?? "uploaded-admission-letter.pdf";

  const result = useMemo(() => {
    const matchedCase =
      verificationCases.find(
        (item) =>
          item.universityName === university &&
          item.agentName === agent &&
          item.country === country,
      ) ?? verificationCases[0];

    const matchedUniversity = universities.find((item) => item.name === university) ?? universities[0];
    const matchedAgent = agents.find((item) => item.name === agent) ?? agents[0];

    const riskScore = Math.min(
      97,
      Math.max(
        18,
        Math.round(
          matchedCase.riskScore * 0.55 +
            matchedUniversity.riskScore * 0.25 +
            matchedAgent.riskScore * 0.2,
        ),
      ),
    );

    const verificationStatus: "verified" | "suspicious" | "needs_review" =
      riskScore >= 75 ? "suspicious" : riskScore >= 45 ? "needs_review" : "verified";

    const admissionLetterStatus =
      matchedCase.letterStatus === "validated"
        ? "চিঠির ফরম্যাট ও ইস্যু ডেটা সঠিক"
        : matchedCase.letterStatus === "tampered"
          ? "চিঠির metadata-তে অমিল পাওয়া গেছে"
          : "মানবীয় রিভিউ প্রয়োজন";

    const recommendation =
      verificationStatus === "verified"
        ? "পরবর্তী ধাপে আর্থিক সক্ষমতা ও ভিসা ডকুমেন্ট যাচাই চালিয়ে যান।"
        : verificationStatus === "suspicious"
          ? "শিক্ষার্থীকে স্থগিত তালিকায় রেখে সরাসরি বিশ্ববিদ্যালয়ের রেজিস্ট্রি অফিসে পুনরায় নিশ্চিত করুন।"
          : "এজেন্টের supporting documents এবং offer letter reference নম্বর হাতে যাচাই করুন।";

    return {
      matchedCase,
      matchedUniversity,
      matchedAgent,
      riskScore,
      verificationStatus,
      admissionLetterStatus,
      recommendation,
    };
  }, [agent, country, university]);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="বিশ্লেষণ ফলাফল"
        title="Verification Result"
        description={`${student} এর কেসের জন্য সম্মিলিত mock intelligence report`}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          label="ভেরিফিকেশন স্ট্যাটাস"
          value={
            result.verificationStatus === "verified"
              ? "Verified"
              : result.verificationStatus === "suspicious"
                ? "Suspicious"
                : "Needs Review"
          }
          tone={
            result.verificationStatus === "verified"
              ? "emerald"
              : result.verificationStatus === "suspicious"
                ? "rose"
                : "amber"
          }
        />
        <KpiCard label="Risk Score" value={result.riskScore.toString()} tone="slate" />
        <KpiCard label="বিশ্ববিদ্যালয় অবস্থা" value={result.matchedUniversity.statusLabelBn} tone="teal" />
        <KpiCard label="এজেন্ট ঝুঁকি" value={result.matchedAgent.riskBandBn} tone="amber" />
        <KpiCard label="স্কোর ব্যান্ড" value={scoreLabel(result.riskScore)} tone="emerald" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard title="যাচাই সারাংশ" description="প্রধান সিগন্যাল ও সুপারিশ">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge variant={result.verificationStatus}>
                {result.verificationStatus === "verified"
                  ? "যাচাইকৃত"
                  : result.verificationStatus === "suspicious"
                    ? "সন্দেহজনক"
                    : "রিভিউ প্রয়োজন"}
              </StatusBadge>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                ফাইল: {file}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">University verification status</p>
                <p className="mt-2 text-lg font-medium text-slate-900">
                  {result.matchedUniversity.statusLabelBn}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {result.matchedUniversity.recognitionBn}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Admission letter validation result</p>
                <p className="mt-2 text-lg font-medium text-slate-900">
                  {result.admissionLetterStatus}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Issue date: {result.matchedCase.issueDate} • Intake: {result.matchedCase.intake}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Agent risk status</p>
                <p className="mt-2 text-lg font-medium text-slate-900">
                  {result.matchedAgent.riskBandBn}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {result.matchedAgent.monitoringNoteBn}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Recommended next step</p>
                <p className="mt-2 text-lg font-medium text-slate-900">{result.recommendation}</p>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="কেস ডিটেইলস" description="সিদ্ধান্তের supporting data points">
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-slate-500">শিক্ষার্থী</p>
              <p className="mt-1 text-base font-medium text-slate-900">{student}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-slate-500">বিশ্ববিদ্যালয়</p>
              <p className="mt-1 text-base font-medium text-slate-900">
                {result.matchedUniversity.name}
              </p>
              <p>
                {result.matchedUniversity.city}, {result.matchedUniversity.country}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-slate-500">এজেন্ট</p>
              <p className="mt-1 text-base font-medium text-slate-900">{result.matchedAgent.name}</p>
              <p>লাইসেন্স নম্বর: {result.matchedAgent.licenseId}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-slate-500">অফিস নোট</p>
              <p className="mt-1">{result.matchedCase.analystNoteBn}</p>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
