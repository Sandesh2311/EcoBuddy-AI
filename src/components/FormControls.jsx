export function NumberField({ label, value, onChange, min = 0, suffix, id }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <div className="mt-2 flex overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-forest focus-within:ring-offset-2">
        <input
          id={id}
          type="number"
          min={min}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full border-0 bg-transparent px-4 py-3 text-base font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        />
        {suffix && (
          <span className="grid place-items-center border-l border-slate-200 px-3 text-sm font-bold text-slate-500">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

export function SelectField({ label, value, onChange, options, id }) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base font-semibold text-ink shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
