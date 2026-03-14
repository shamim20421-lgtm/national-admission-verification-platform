"use client";

type FilterConfig = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
};

export function SearchFilterToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  filters = [],
  resultCount,
}: {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  filters?: FilterConfig[];
  resultCount?: number;
}) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white/85 p-4">
      <div className="grid gap-4 xl:grid-cols-[1.3fr_repeat(2,minmax(0,0.7fr))]">
        <label className="field">
          <span>অনুসন্ধান</span>
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="search-input"
          />
        </label>

        {filters.map((filter) => (
          <label key={filter.label} className="field">
            <span>{filter.label}</span>
            <select value={filter.value} onChange={(event) => filter.onChange(event.target.value)}>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {typeof resultCount === "number" ? (
        <p className="mt-4 text-sm text-slate-500">মোট ফলাফল: {resultCount}</p>
      ) : null}
    </div>
  );
}
