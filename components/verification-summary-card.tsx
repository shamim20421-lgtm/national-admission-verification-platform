import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";
import { Status, getStatusLabel } from "@/lib/mock-data";

export function VerificationSummaryCard({
  status,
  title,
  description,
  riskScore,
}: {
  status: Status;
  title: string;
  description: string;
  riskScore: number;
}) {
  return (
    <div className="rounded-[1.85rem] bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(15,118,110,0.92))] p-6 text-white shadow-[0_28px_55px_rgba(15,23,42,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge variant={status}>{getStatusLabel(status)}</StatusBadge>
        <RiskBadge score={riskScore} />
      </div>
      <h2 className="mt-5 text-3xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-8 text-teal-50/90">{description}</p>
    </div>
  );
}
