"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { StatusBadge } from "@/components/status-badge";
import { agents, countries, universities } from "@/lib/mock-data";

const formatFileSize = (size: number) => {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
};

export default function StudentVerificationPage() {
  const router = useRouter();
  const [admissionLetter, setAdmissionLetter] = useState<File | null>(null);
  const [universityName, setUniversityName] = useState(universities[0]?.name ?? "");
  const [country, setCountry] = useState(universities[0]?.country ?? "");
  const [agentName, setAgentName] = useState(agents[0]?.name ?? "");
  const [studentName, setStudentName] = useState("মাহিয়া রহমান");

  const selectedUniversity = useMemo(
    () => universities.find((item) => item.name === universityName),
    [universityName],
  );

  const selectedAgent = useMemo(
    () => agents.find((item) => item.name === agentName),
    [agentName],
  );

  const verificationReady = Boolean(studentName.trim() && universityName && country && agentName);

  const handleVerify = () => {
    const params = new URLSearchParams({
      student: studentName,
      university: universityName,
      country,
      agent: agentName,
      file: admissionLetter?.name ?? "uploaded-admission-letter.pdf",
    });

    router.push(`/verification-result?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="নতুন যাচাই"
        title="স্টুডেন্ট ভেরিফিকেশন"
        description="ভর্তি চিঠি, বিশ্ববিদ্যালয় এবং এজেন্টের তথ্য একসাথে সংগ্রহ করে দ্রুত একটি formal verification case তৈরি করুন।"
      />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="ভেরিফিকেশন সাবমিশন"
          description="ডকুমেন্ট আপলোড, প্রতিষ্ঠান নির্বাচন এবং এজেন্ট তথ্য পূরণ করে official screening শুরু করুন।"
        >
          <div className="space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field md:col-span-2">
                <span>শিক্ষার্থীর নাম</span>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="উদাহরণ: মাহিয়া রহমান"
                />
              </label>

              <label className="field">
                <span>University Name</span>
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
                <span>Country</span>
                <select value={country} onChange={(e) => setCountry(e.target.value)}>
                  {countries.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field md:col-span-2">
                <span>Agent Name</span>
                <select value={agentName} onChange={(e) => setAgentName(e.target.value)}>
                  {agents.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(15,118,110,0.06),rgba(255,255,255,0.95))] p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm uppercase tracking-[0.28em] text-teal-700">Document intake</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-950">
                    Admission Letter আপলোড
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    PDF, JPG অথবা PNG format গ্রহণযোগ্য। OCR-ready, stamp-visible এবং complete offer
                    letter upload করা হলে verification quality আরও ভালো হবে।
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
                      Admission letter upload করলে নিচে document summary স্বয়ংক্রিয়ভাবে আপডেট হবে।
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
          <SectionCard
            title="ডকুমেন্ট সারাংশ"
            description="আপলোড এবং নির্বাচিত metadata থেকে verification-ready overview"
          >
            <div className="space-y-4">
              <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Submission packet</p>
                <h3 className="mt-2 text-2xl font-semibold">
                  {admissionLetter ? "Document received" : "Document pending"}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {admissionLetter
                    ? "ফাইলটি verification queue-তে পাঠানোর জন্য প্রস্তুত।"
                    : "Admission letter upload হলেই summary card-এ file intelligence দেখানো হবে।"}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryItem label="ফাইলের নাম" value={admissionLetter?.name ?? "এখনও যোগ হয়নি"} />
                <SummaryItem
                  label="ফাইল সাইজ"
                  value={admissionLetter ? formatFileSize(admissionLetter.size) : "অপেক্ষমাণ"}
                />
                <SummaryItem
                  label="ফাইল টাইপ"
                  value={admissionLetter?.type || "PDF / PNG / JPG"}
                />
                <SummaryItem
                  label="সাবমিশন অবস্থা"
                  value={admissionLetter ? "সংযুক্ত" : "অসম্পূর্ণ"}
                />
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">কেস ব্রিফ</p>
                <p className="mt-2 text-base font-medium text-slate-900">{studentName || "শিক্ষার্থীর নাম নেই"}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {selectedUniversity?.name} • {country}
                </p>
                <p className="text-sm leading-7 text-slate-600">{selectedAgent?.name}</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Verification Action"
            description="Final review করে verification engine-এ mock analysis চালু করুন"
          >
            <div className="space-y-4">
              <div className="grid gap-3">
                <SignalRow
                  label="বিশ্ববিদ্যালয় অবস্থা"
                  value={selectedUniversity?.statusLabelBn ?? "অজানা"}
                  helper={selectedUniversity?.recognitionBn ?? "তথ্য পাওয়া যায়নি"}
                />
                <SignalRow
                  label="এজেন্ট অবস্থা"
                  value={selectedAgent?.riskBandBn ?? "অজানা"}
                  helper={selectedAgent?.licenseStatusBn ?? "লাইসেন্স তথ্য পাওয়া যায়নি"}
                />
                <SignalRow
                  label="সাবমিশন প্রস্তুতি"
                  value={verificationReady ? "সম্পূর্ণ" : "অসম্পূর্ণ"}
                  helper={
                    verificationReady
                      ? "মূল ক্ষেত্রগুলো পূরণ হয়েছে, verify করা যাবে।"
                      : "সব প্রয়োজনীয় ক্ষেত্র পূরণ করুন।"
                  }
                />
              </div>

              <button
                type="button"
                onClick={handleVerify}
                disabled={!verificationReady}
                className="w-full rounded-[1.4rem] bg-[linear-gradient(135deg,#0f766e,#0b3f3c)] px-5 py-4 text-left text-white shadow-[0_20px_45px_rgba(15,118,110,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <span className="block text-sm uppercase tracking-[0.24em] text-teal-100">
                  Start verification
                </span>
                <span className="mt-2 block text-2xl font-semibold">ভেরিফিকেশন চালু করুন</span>
                <span className="mt-2 block text-sm leading-7 text-teal-50/90">
                  Student, university, agent এবং admission letter signals একত্রে বিশ্লেষণ করা হবে।
                </span>
              </button>
            </div>
          </SectionCard>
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

function SignalRow({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-base font-semibold text-slate-900">{value}</p>
        </div>
      </div>
      <p className="mt-2 text-sm leading-7 text-slate-600">{helper}</p>
    </div>
  );
}
