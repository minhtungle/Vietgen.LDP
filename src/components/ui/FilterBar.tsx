"use client";

export type FilterOption = { key: string; label: string; count?: number };

/** Hàng nút lọc dạng viên thuốc. */
export default function FilterBar({
  options,
  value,
  onChange,
  large = false,
}: {
  options: FilterOption[];
  value: string;
  onChange: (key: string) => void;
  large?: boolean;
}) {
  return (
    <div className={"ldp-filter" + (large ? " ldp-filter-lg" : "")} role="group">
      {options.map((o) => (
        <button type="button" key={o.key} className={value === o.key ? "active" : ""} aria-pressed={value === o.key} onClick={() => onChange(o.key)}>
          {o.label}
          {o.count !== undefined && <b>{o.count}</b>}
        </button>
      ))}
    </div>
  );
}
