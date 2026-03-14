import { verificationCases } from "@/lib/mock-data";

const previewCases = verificationCases.slice(0, 4);

export function DashboardPreview() {
  return (
    <div className="glass-panel rounded-[2rem] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Live control room</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Monitoring Snapshot</h2>
        </div>
        <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
          Sync Active
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        {previewCases.map((item, index) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/70 bg-white/85 p-4"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500">{item.id}</p>
                <h3 className="text-base font-medium text-slate-900">{item.studentName}</h3>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                Risk {item.riskScore}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {item.universityName} • {item.country}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
