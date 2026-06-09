import PropTypes from 'prop-types';

export default function PromptButtonList({ prompts, onSelect }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          aria-label={prompt}
          className="rounded-full border border-forest/15 bg-white/70 px-3 py-2 text-xs font-bold text-forest transition hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

PromptButtonList.propTypes = {
  prompts: PropTypes.arrayOf(PropTypes.string).isRequired,
  onSelect: PropTypes.func.isRequired,
};
