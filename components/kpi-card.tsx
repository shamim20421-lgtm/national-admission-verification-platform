const toneClasses = {
  teal: "from-teal-500/15 to-teal-500/5 text-teal-900 ring-teal-200",
  emerald: "from-emerald-500/15 to-emerald-500/5 text-emerald-900 ring-emerald-200",
  amber: "from-amber-500/15 to-amber-500/5 text-amber-900 ring-amber-200",
  rose: "from-rose-500/15 to-rose-500/5 text-rose-900 ring-rose-200",
  slate: "from-slate-500/15 to-slate-500/5 text-slate-900 ring-slate-200",
} as const;

export function KpiCard({
  label,
  value,
  tone = "teal",
  helper,
}: {
  label: string;
  value: string;
  tone?: keyof typeof toneClasses;
  helper?: string;
}) {
  return (
    <div
      className={`rounded-[1.75rem] bg-gradient-to-br p-5 ring-1 ${toneClasses[tone]} shadow-sm`}
    >
      <p className="text-sm text-slate-500">{label}</p>
      <h3 className="mt-3 text-3xl font-semibold tracking-tight">{value}</h3>
      {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
    </div>
  );
}
