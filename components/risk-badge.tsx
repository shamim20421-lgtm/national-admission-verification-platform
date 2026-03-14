import { getRiskLevelFromScore } from "@/lib/mock-data";

export function RiskBadge({ score }: { score: number }) {
  const level = getRiskLevelFromScore(score);
  const classes =
    level === "উচ্চ"
      ? "bg-rose-100 text-rose-700"
      : level === "মধ্যম"
        ? "bg-amber-100 text-amber-700"
        : "bg-emerald-100 text-emerald-700";

  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${classes}`}>
      ঝুঁকি {level} • {score}
    </span>
  );
}
