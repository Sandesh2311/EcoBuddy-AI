import PropTypes from 'prop-types';

export default function ChallengeChecklist({ challenges, completedChallenges, toggleChallenge }) {
  return (
    <div className="mt-5 grid gap-3">
      {challenges.map((challenge) => (
        <label
          key={challenge.id}
          className="flex cursor-pointer gap-3 rounded-lg border border-slate-200 bg-white/70 p-4 transition hover:bg-white"
        >
          <input
            type="checkbox"
            checked={Boolean(completedChallenges[challenge.id])}
            onChange={() => toggleChallenge(challenge.id)}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-forest focus:ring-forest"
          />
          <span>
            <span className="block font-black text-ink">{challenge.title}</span>
            <span className="mt-1 block text-sm leading-6 text-slate-600">{challenge.description}</span>
            <span className="mt-2 block text-xs font-bold uppercase tracking-[0.14em] text-forest">
              +{challenge.points} points
            </span>
          </span>
        </label>
      ))}
    </div>
  );
}

ChallengeChecklist.propTypes = {
  challenges: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      points: PropTypes.number.isRequired,
    }),
  ).isRequired,
  completedChallenges: PropTypes.objectOf(PropTypes.bool).isRequired,
  toggleChallenge: PropTypes.func.isRequired,
};
