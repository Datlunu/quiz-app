import PropTypes from 'prop-types'

/**
 * ResultPage summarizes the user's performance and offers a restart CTA.
 */
const ResultPage = ({ score, total, answers, questions, onRestart }) => {
  const accuracy = Math.round((score / total) * 100)

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 pb-12 pt-12 md:px-6">
      <section className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-white shadow-card">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/80">Quiz Completed</p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">
          You scored {score} / {total}
        </h1>
        <p className="mt-4 text-lg text-white/90">
          Great effort! Keep practicing to maintain your momentum.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-white/90">
          <span className="rounded-full bg-white/20 px-4 py-2">Accuracy: {accuracy}%</span>
          <span className="rounded-full bg-white/20 px-4 py-2">
            Answered: {answers.filter(Boolean).length} / {total}
          </span>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-brand transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Restart Quiz
        </button>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-card">
        <h2 className="text-2xl font-semibold text-slate-900">Answer Review</h2>
        <p className="mt-1 text-sm text-slate-500">Review your selections to identify focus areas.</p>

        <ol className="mt-6 space-y-4">
          {questions.map((question, index) => {
            const userAnswer = answers[index]
            const isCorrect = userAnswer === question.correctAnswer

            return (
              <li
                key={question.id}
                className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 shadow-sm"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Question {index + 1}
                </p>
                <p className="mt-1 text-lg font-medium text-slate-900">{question.question}</p>

                <div className="mt-3 flex flex-col gap-2 text-sm">
                  <span
                    className={`font-semibold ${
                      isCorrect ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    Your answer: {userAnswer || 'Not answered'}
                  </span>
                  {!isCorrect && (
                    <span className="text-slate-600">
                      Correct answer: <span className="font-semibold text-brand">{question.correctAnswer}</span>
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

ResultPage.propTypes = {
  score: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  answers: PropTypes.arrayOf(PropTypes.string),
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      question: PropTypes.string,
      correctAnswer: PropTypes.string,
    }),
  ).isRequired,
  onRestart: PropTypes.func.isRequired,
}

ResultPage.defaultProps = {
  answers: [],
}

export default ResultPage

