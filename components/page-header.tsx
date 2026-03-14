export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm uppercase tracking-[0.3em] text-teal-700">{eyebrow}</p>
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-950 md:text-4xl">{title}</h1>
        <p className="max-w-3xl text-base leading-8 text-slate-600">{description}</p>
      </div>
    </div>
  );
}
