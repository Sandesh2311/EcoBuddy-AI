import PropTypes from 'prop-types';
import Card from './Card';

export default function SessionSummaryCard({ result }) {
  return (
    <Card className="h-fit">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-forest text-white">
          <span aria-hidden="true">⭐</span>
        </span>
        <div>
          <p className="font-black">Session context</p>
          <p className="text-sm text-slate-600">{result.category} footprint</p>
        </div>
      </div>

      <dl className="mt-6 grid gap-3 text-sm">
        <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
          <dt className="font-bold text-slate-600">Total</dt>
          <dd className="font-black text-forest">{result.totalTonnes}t</dd>
        </div>
        <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
          <dt className="font-bold text-slate-600">Score</dt>
          <dd className="font-black text-forest">{result.ecoScore}/100</dd>
        </div>
        <div className="flex justify-between gap-3 rounded-lg bg-white/70 p-3">
          <dt className="font-bold text-slate-600">Top source</dt>
          <dd className="font-black text-forest">{result.highestSource.key}</dd>
        </div>
      </dl>
    </Card>
  );
}

SessionSummaryCard.propTypes = {
  result: PropTypes.shape({
    totalTonnes: PropTypes.number.isRequired,
    ecoScore: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    highestSource: PropTypes.shape({
      key: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};
