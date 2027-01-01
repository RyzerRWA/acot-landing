/** Whole-number field that shows thousands separators while typing. Empty counts as 0. */
export function NumberField({ label, unit, value, onChange }: { label: string; unit: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="block text-[14px] font-medium text-ink">
      {label}
      <span className="mt-2 flex h-13 items-center gap-3 rounded-2xl border border-brown/20 bg-white/85 px-4 focus-within:border-brown focus-within:ring-2 focus-within:ring-brown/25">
        <input
          inputMode="numeric"
          value={value ? value.toLocaleString("en") : ""}
          onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "").slice(0, 10)))}
          className="min-w-0 flex-1 bg-transparent text-[19px] font-semibold tabular-nums tracking-tight outline-none"
        />
        <span className="font-normal text-ink/60">{unit}</span>
      </span>
    </label>
  );
}
