"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { RiskBadge } from "@/components/risk-badge";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import {
  agents,
  countries,
  evaluateApplicationInput,
  formatCurrency,
  getStatusLabel,
  incomeRanges,
  programDurations,
  universities,
} from "@/lib/mock-data";

const programOptions = [
  "Master of Data Science",
  "MSc Cyber Security",
  "MBA Global",
  "Master of Information Systems",
  "BSc Computer Science",
  "MSc Artificial Intelligence",
];

const formatFileSize = (size: number) => {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
};

export default function StudentVerificationPage() {
  const router = useRouter();
  const [admissionLetter, setAdmissionLetter] = useState<File | null>(null);
  const [studentName, setStudentName] = useState("মাহিয়া রহমান");
  const [universityName, setUniversityName] = useState(universities[0]?.name ?? "");
  const [country, setCountry] = useState(universities[0]?.country ?? "");
  const [programName, setProgramName] = useState(programOptions[0]);
  const [tuitionAmount, setTuitionAmount] = useState("46000");
  const [programDuration, setProgramDuration] = useState("24");
  const [scholarshipAmount, setScholarshipAmount] = useState("8000");
  const [academicScore, setAcademicScore] = useState("3.78");
  const [guardianIncomeRange, setGuardianIncomeRange] = useState(incomeRanges[0] ?? "");
  const [agentName, setAgentName] = useState(agents[0]?.name ?? "");

  const selectedUniversity = useMemo(
    () => universities.find((item) => item.name === universityName),
    [universityName],
  );

  const selectedAgent = useMemo(
    () => agents.find((item) => item.name === agentName),
    [agentName],
  );

  const preview = useMemo(
    () =>
      evaluateApplicationInput({
        studentName,
        universityName,
        country,
        programName,
        tuitionAmount: Number(tuitionAmount || 0),
        scholarshipAmount: Number(scholarshipAmount || 0),
        programDurationMonths: Number(programDuration || 0),
        academicScore: Number(academicScore || 0),
        guardianIncomeRange,
        agentName,
        admissionLetterFileName: admissionLetter?.name,
      }),
    [
      academicScore,
      admissionLetter?.name,
      agentName,
      country,
      guardianIncomeRange,
      programDuration,
      programName,
      scholarshipAmount,
      studentName,
      tuitionAmount,
      universityName,
    ],
  );

  const verificationReady = Boolean(
    studentName.trim() &&
      universityName &&
      country &&
      programName &&
      tuitionAmount &&
      programDuration &&
      academicScore &&
      guardianIncomeRange &&
      agentName,
  );

  const handleVerify = () => {
    const params = new URLSearchParams({
      student: studentName,
      university: universityName,
      country,
      program: programName,
      tuition: tuitionAmount,
      duration: programDuration,
      scholarship: scholarshipAmount,
      score: academicScore,
      income: guardianIncomeRange,
      agent: agentName,
      file: admissionLetter?.name ?? "uploaded-admission-letter.pdf",
    });

    router.push(`/verification-result?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="নতুন আবেদন"
        title="আবেদন যাচাই"
        description="ভর্তি তথ্য, ডকুমেন্ট এবং আর্থিক readiness inputs পূরণ করে unified verification + finance review case তৈরি করুন।"
      />

      <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
        <SectionCard
          title="আবেদন সাবমিশন ফর্ম"
          description="সবগুলো ক্ষেত্র Bangla review workflow অনুযায়ী পূরণ করুন"
        >
          <div className="space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field md:col-span-2">
                <span>শিক্ষার্থীর নাম</span>
                <input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
              </label>

              <label className="field">
                <span>বিশ্ববিদ্যালয়ের নাম</span>
                <select
                  value={universityName}
                  onChange={(e) => {
                    setUniversityName(e.target.value);
                    const match = universities.find((item) => item.name === e.target.value);
                    if (match) {
                      setCountry(match.country);
                    }
                  }}
                >
                  {universities.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>দেশ</span>
                <select value={country} onChange={(e) => setCountry(e.target.value)}>
                  {countries.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>প্রোগ্রামের নাম</span>
                <select value={programName} onChange={(e) => setProgramName(e.target.value)}>
                  {programOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>এজেন্টের নাম</span>
                <select value={agentName} onChange={(e) => setAgentName(e.target.value)}>
                  {agents.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>টিউশন পরিমাণ (USD)</span>
                <input
                  type="number"
                  min="0"
                  value={tuitionAmount}
                  onChange={(e) => setTuitionAmount(e.target.value)}
                />
              </label>

              <label className="field">
                <span>প্রোগ্রামের সময়কাল (মাস)</span>
                <select value={programDuration} onChange={(e) => setProgramDuration(e.target.value)}>
                  {programDurations.map((item) => (
                    <option key={item} value={item}>
                      {item} মাস
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>স্কলারশিপ পরিমাণ (USD)</span>
                <input
                  type="number"
                  min="0"
                  value={scholarshipAmount}
                  onChange={(e) => setScholarshipAmount(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Academic Score / GPA</span>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.01"
                  value={academicScore}
                  onChange={(e) => setAcademicScore(e.target.value)}
                />
              </label>

              <label className="field md:col-span-2">
                <span>Guardian Income Range</span>
                <select value={guardianIncomeRange} onChange={(e) => setGuardianIncomeRange(e.target.value)}>
                  {incomeRanges.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(15,118,110,0.06),rgba(255,255,255,0.95))] p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm uppercase tracking-[0.28em] text-teal-700">ডকুমেন্ট intake</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                    Admission Letter আপলোড
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    PDF, JPG অথবা PNG format গ্রহণযোগ্য। ডকুমেন্টটি final approval নয়, বরং review
                    workflow-এর জন্য intake evidence হিসেবে ব্যবহৃত হবে।
                  </p>
                </div>
                <StatusBadge variant={admissionLetter ? "verified" : "needs_review"}>
                  {admissionLetter ? "ডকুমেন্ট যুক্ত হয়েছে" : "ডকুমেন্ট অপেক্ষমাণ"}
                </StatusBadge>
              </div>

              <label className="mt-5 block cursor-pointer rounded-[1.5rem] border border-dashed border-teal-300 bg-white/80 p-6 transition hover:border-teal-500 hover:bg-white">
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={(e) => setAdmissionLetter(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {admissionLetter ? admissionLetter.name : "ফাইল নির্বাচন করুন বা এখানে ক্লিক করুন"}
                    </p>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Verification result page-এ document summary, risk signals এবং finance readiness
                      output দেখানো হবে।
                    </p>
                  </div>
                  <span className="inline-flex rounded-full bg-teal-600 px-4 py-2 text-sm font-medium text-white">
                    ফাইল বাছাই
                  </span>
                </div>
              </label>
            </div>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="ডকুমেন্ট সারাংশ" description="বর্তমান ইনপুটের তাৎক্ষণিক overview">
            <div className="space-y-4">
              <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Submission packet</p>
                <h3 className="mt-2 text-2xl font-semibold">{studentName}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {programName} • {country} • {Number(programDuration || 0)} মাস
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryItem label="ফাইলের নাম" value={admissionLetter?.name ?? "এখনও যোগ হয়নি"} />
                <SummaryItem
                  label="ফাইল সাইজ"
                  value={admissionLetter ? formatFileSize(admissionLetter.size) : "অপেক্ষমাণ"}
                />
                <SummaryItem label="টিউশন" value={formatCurrency(Number(tuitionAmount || 0))} />
                <SummaryItem label="স্কলারশিপ" value={formatCurrency(Number(scholarshipAmount || 0))} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="লাইভ বিশ্লেষণ" description="ইনপুটভিত্তিক preliminary verification + finance signals">
            <div className="space-y-4">
              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">বিশ্ববিদ্যালয় অবস্থা</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {selectedUniversity?.statusLabelBn ?? "তথ্য নেই"}
                    </p>
                  </div>
                  <StatusBadge variant={selectedUniversity?.status ?? "monitored"}>
                    {selectedUniversity?.riskLevelBn ?? "মধ্যম ঝুঁকি"}
                  </StatusBadge>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">{selectedUniversity?.recognitionBn}</p>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">এজেন্ট ঝুঁকি</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {selectedAgent?.verificationStatusBn ?? "তথ্য নেই"}
                    </p>
                  </div>
                  <RiskBadge score={selectedAgent?.riskScore ?? 0} />
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-600">{selectedAgent?.licenseStatusBn}</p>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">প্রাথমিক finance readiness</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{preview.financeEligibility}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {preview.suggestedSupportPath} • {preview.indicativeSupportLevel}
                </p>
              </div>
            </div>
          </SectionCard>

          <button
            type="button"
            onClick={handleVerify}
            disabled={!verificationReady}
            className="w-full rounded-[1.4rem] bg-[linear-gradient(135deg,#0f766e,#0b3f3c)] px-5 py-5 text-left text-white shadow-[0_20px_45px_rgba(15,118,110,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            <span className="block text-sm uppercase tracking-[0.24em] text-teal-100">
              আবেদন যাচাই
            </span>
            <span className="mt-2 block text-2xl font-semibold">আবেদন যাচাই করুন</span>
            <span className="mt-2 block text-sm leading-7 text-teal-50/90">
              {getStatusLabel(preview.verificationStatus)} • {preview.financeEligibility}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}
