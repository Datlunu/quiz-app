import { useEffect, useMemo, useState } from 'react'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'

const QUESTIONS_URL = new URL('./data/questions.json', import.meta.url)

const App = () => {
  const [questions, setQuestions] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | completed | error
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState([])
  const [error, setError] = useState('')

  // Load questions once on mount
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch(QUESTIONS_URL)
        if (!response.ok) {
          throw new Error('Unable to load questions. Please try again later.')
        }
        const data = await response.json()
        setQuestions(data)
        setSelectedAnswers(Array(data.length).fill(''))
        setStatus('ready')
      } catch (err) {
        setError(err.message)
        setStatus('error')
      }
    }

    loadQuestions()
  }, [])

  const handleSelectAnswer = (answer) => {
    setSelectedAnswers((prev) => {
      const next = [...prev]
      next[activeIndex] = answer
      return next
    })
  }

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(prev + 1, questions.length - 1))
  }

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0))
  }

  const handleSubmit = () => {
    setStatus('completed')
  }

  const handleRestart = () => {
    setActiveIndex(0)
    setSelectedAnswers(Array(questions.length).fill(''))
    setStatus('ready')
  }

  const score = useMemo(() => {
    if (!questions.length) return 0
    return selectedAnswers.reduce((total, answer, index) => {
      return answer === questions[index]?.correctAnswer ? total + 1 : total
    }, 0)
  }, [questions, selectedAnswers])

  if (status === 'loading') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-lg font-medium text-slate-600">Loading questions...</p>
      </main>
    )
  }

  if (status === 'error') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-card">
          <h1 className="text-2xl font-semibold text-slate-900">Something went wrong</h1>
          <p className="mt-3 text-slate-600">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-brand px-6 py-3 font-semibold text-white"
          >
            Retry
          </button>
        </div>
      </main>
    )
  }

  if (status === 'completed') {
    return (
      <main className="min-h-screen bg-slate-50 pb-16">
        <ResultPage
          score={score}
          total={questions.length}
          answers={selectedAnswers}
          questions={questions}
          onRestart={handleRestart}
        />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <QuizPage
        questions={questions}
        activeIndex={activeIndex}
        selectedAnswer={selectedAnswers[activeIndex]}
        onSelectAnswer={handleSelectAnswer}
        onNext={handleNext}
        onPrev={handlePrev}
        onSubmit={handleSubmit}
      />
    </main>
  )
}

export default App

