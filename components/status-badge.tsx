const badgeStyles = {
  verified: "bg-emerald-100 text-emerald-700",
  suspicious: "bg-rose-100 text-rose-700",
  needs_review: "bg-amber-100 text-amber-700",
  monitored: "bg-sky-100 text-sky-700",
  caution: "bg-amber-100 text-amber-700",
  neutral: "bg-slate-100 text-slate-700",
} as const;

export function StatusBadge({
  variant,
  children,
}: {
  variant: keyof typeof badgeStyles;
  children: React.ReactNode;
}) {
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${badgeStyles[variant]}`}>
      {children}
    </span>
  );
}
