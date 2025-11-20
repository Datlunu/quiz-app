import PropTypes from 'prop-types'
import QuestionCard from '../components/QuestionCard'
import ProgressBar from '../components/ProgressBar'

/**
 * QuizPage renders the quiz interface for the active question.
 */
const QuizPage = ({
  questions,
  activeIndex,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  onPrev,
  onSubmit,
}) => {
  const totalQuestions = questions.length
  const questionNumber = activeIndex + 1
  const isLastQuestion = questionNumber === totalQuestions

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 pb-12 pt-8 md:px-6 lg:pt-12">
      <header className="flex flex-col gap-4 rounded-2xl bg-white/80 p-6 shadow-card backdrop-blur">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Frontend Fundamentals Quiz</h1>
        <p className="text-base text-slate-600">
          Test your knowledge across React, JavaScript, and UI best practices. Track your progress and
          revisit questions anytime.
        </p>
        <ProgressBar current={questionNumber} total={totalQuestions} />
      </header>

      <QuestionCard
        question={questions[activeIndex]}
        selectedAnswer={selectedAnswer}
        onSelect={onSelectAnswer}
      />

      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          type="button"
          onClick={onPrev}
          disabled={questionNumber === 1}
          className="rounded-xl border border-transparent bg-slate-100 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous Question
        </button>

        <div className="flex flex-col gap-3 md:flex-row">
          <button
            type="button"
            onClick={isLastQuestion ? onSubmit : onNext}
            disabled={!selectedAnswer}
            className={`rounded-xl px-8 py-3 text-base font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40 ${
              isLastQuestion
                ? 'bg-emerald-500 hover:bg-emerald-600'
                : 'bg-brand hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand/60'
            }`}
          >
            {isLastQuestion ? 'Submit Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  )
}

QuizPage.propTypes = {
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      question: PropTypes.string,
      options: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  activeIndex: PropTypes.number.isRequired,
  selectedAnswer: PropTypes.string,
  onSelectAnswer: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrev: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}

QuizPage.defaultProps = {
  selectedAnswer: '',
}

export default QuizPage

