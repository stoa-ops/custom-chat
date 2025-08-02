import PropTypes from 'prop-types'

function ErrorMessage({ error, onRetry }) {
  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-xs lg:max-w-md px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-800">
        <div className="flex items-start space-x-2">
          <span className="text-red-500 mt-0.5">⚠️</span>
          <div className="flex-1">
            <p className="text-sm font-medium">Error</p>
            <p className="text-xs mt-1 text-red-600">{error}</p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="mt-2 text-xs bg-red-100 hover:bg-red-200 text-red-700 px-2 py-1 rounded transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

ErrorMessage.propTypes = {
  error: PropTypes.string.isRequired,
  onRetry: PropTypes.func
}

export default ErrorMessage