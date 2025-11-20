import PropTypes from 'prop-types'

/**
 * QuestionCard renders a single multiple-choice question and handles selection UX.
 */
const QuestionCard = ({ question, selectedAnswer, onSelect }) => {
  return (
    <section className="w-full rounded-2xl bg-white p-6 shadow-card transition lg:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand">Question</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">{question.question}</h2>

      <div className="mt-6 flex flex-col gap-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              className={`w-full rounded-xl border px-4 py-3 text-left text-base font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                isSelected
                  ? 'border-brand bg-brand-light text-brand-dark shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand/40 hover:bg-brand/5'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </section>
  )
}

QuestionCard.propTypes = {
  question: PropTypes.shape({
    question: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  selectedAnswer: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
}

QuestionCard.defaultProps = {
  selectedAnswer: '',
}

export default QuestionCard

