import { StatusBadge } from "@/components/status-badge";
import { FinanceEligibility, SupportPath, getFinanceEligibilityVariant } from "@/lib/mock-data";

export function FinanceReadinessCard({
  verificationStatus,
  riskScore,
  financeEligibility,
  suggestedSupportPath,
  indicativeSupportLevel,
  nextStep,
}: {
  verificationStatus: string;
  riskScore: number;
  financeEligibility: FinanceEligibility;
  suggestedSupportPath: SupportPath;
  indicativeSupportLevel: string;
  nextStep: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(135deg,rgba(15,118,110,0.06),rgba(255,255,255,0.95))] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-teal-700">আর্থিক উপযুক্ততা</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Financial Readiness Summary</h3>
        </div>
        <StatusBadge variant={getFinanceEligibilityVariant(financeEligibility)}>
          {financeEligibility}
        </StatusBadge>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Item label="ভেরিফিকেশন স্ট্যাটাস" value={verificationStatus} />
        <Item label="রিস্ক স্কোর" value={riskScore.toString()} />
        <Item label="ইন্ডিকেটিভ সাপোর্ট পাথ" value={suggestedSupportPath} />
        <Item label="ইন্ডিকেটিভ সাপোর্ট লেভেল" value={indicativeSupportLevel} />
      </div>

      <div className="mt-4 rounded-2xl border border-white/80 bg-white/90 p-4">
        <p className="text-sm text-slate-500">পরবর্তী করণীয়</p>
        <p className="mt-2 text-sm leading-7 text-slate-700">{nextStep}</p>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/90 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
