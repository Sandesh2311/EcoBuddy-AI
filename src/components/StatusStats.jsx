import PropTypes from 'prop-types';

export default function StatusStats({ items, className }) {
  return (
    <dl className={`grid gap-3 ${className ?? ''}`}>
      {items.map(({ label, value }) => (
        <div key={label} className="rounded-lg border border-white/70 bg-white/65 p-4 shadow-sm backdrop-blur">
          <dt className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</dt>
          <dd className="mt-2 text-xl font-black text-forest">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

StatusStats.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ).isRequired,
  className: PropTypes.string,
};

StatusStats.defaultProps = {
  className: '',
};
