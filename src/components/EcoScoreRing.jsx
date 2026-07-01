import { getScoreExplanation } from '../utils/recommendations';

export default function EcoScoreRing({ score, category }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-40 w-40" role="img" aria-label={`Carbon intelligence score ${score} out of 100`}>
        <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#d7eadf" strokeWidth="12" />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#15803d"
            strokeLinecap="round"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div>
            <p className="text-4xl font-black text-forest">{score}</p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Carbon Score</p>
          </div>
        </div>
      </div>
      <p className="mt-4 max-w-xs text-sm leading-6 text-slate-700">
        {getScoreExplanation(score, category)}
      </p>
    </div>
  );
}
