import PropTypes from 'prop-types'

/**
 * ProgressBar displays the current question index relative to the total.
 */
const ProgressBar = ({ current, total }) => {
  const progressPercent = Math.round((current / total) * 100)

  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-600">
        <span>
          Question {current} / {total}
        </span>
        <span>{progressPercent}%</span>
      </div>
      <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-brand transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}

ProgressBar.propTypes = {
  current: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
}

export default ProgressBar

