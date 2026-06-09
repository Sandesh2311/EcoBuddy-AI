import Card from './Card';

export default function MetricCard({ icon: Icon, label, value, helper }) {
  return (
    <Card className="min-h-36">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-600">{label}</p>
          <p className="mt-3 text-3xl font-black text-ink">{value}</p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-forest/10 text-forest">
          <Icon size={22} aria-hidden="true" />
        </span>
      </div>
      {helper && <p className="mt-4 text-sm leading-6 text-slate-600">{helper}</p>}
    </Card>
  );
}
