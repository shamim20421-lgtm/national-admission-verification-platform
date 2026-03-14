import Link from "next/link";
import { RiskBadge } from "@/components/risk-badge";
import { StatusBadge } from "@/components/status-badge";
import { getRecentApplications } from "@/lib/mock-data";

const previewCases = getRecentApplications(4);

export function DashboardPreview() {
  return (
    <div className="glass-panel rounded-[2rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">লাইভ মনিটরিং</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">সাম্প্রতিক আবেদন</h2>
        </div>
        <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
          সিঙ্ক সক্রিয়
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        {previewCases.map((item) => (
          <Link
            key={item.id}
            href={`/verification-result?id=${item.id}`}
            className="rounded-2xl border border-white/70 bg-white/85 p-4 transition hover:-translate-y-0.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">{item.id}</p>
                <h3 className="text-base font-medium text-slate-900">{item.studentName}</h3>
              </div>
              <StatusBadge variant={item.verificationStatus}>
                {item.verificationStatus === "verified"
                  ? "যাচাইকৃত"
                  : item.verificationStatus === "suspicious"
                    ? "সন্দেহজনক"
                    : "রিভিউ প্রয়োজন"}
              </StatusBadge>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {item.universityName} • {item.country}
            </p>
            <div className="mt-3">
              <RiskBadge score={item.riskScore} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
