import PropTypes from 'prop-types';

export default function RecommendationList({ recommendations }) {
  return (
    <div className="mt-5 grid gap-3">
      {recommendations.map((item) => (
        <div
          key={`${item.focus}-${item.title}`}
          className="rounded-lg border border-slate-200 bg-white/70 p-4"
        >
          <p className="text-sm font-black text-forest">{item.title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

RecommendationList.propTypes = {
  recommendations: PropTypes.arrayOf(
    PropTypes.shape({
      focus: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    }),
  ).isRequired,
};
