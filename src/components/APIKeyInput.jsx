import { useState } from 'react'
import PropTypes from 'prop-types'

function APIKeyInput({ onAPIKeySet, currentKey, isTestingConnection }) {
  const [apiKey, setApiKey] = useState(currentKey || '')
  const [showKey, setShowKey] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (apiKey.trim()) {
      onAPIKeySet(apiKey.trim())
    }
  }

  const isConfigured = !!currentKey

  return (
    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <span className="text-blue-500 text-lg">🤖</span>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-medium text-blue-800">
            {isConfigured ? 'AI Chat Enabled' : 'Configure AI Chat'}
          </h3>
          <p className="text-xs text-blue-600 mt-1">
            {isConfigured 
              ? 'Connected to OpenRouter AI. Your messages will get intelligent responses.'
              : 'Enter your OpenRouter API key to enable AI-powered responses.'
            }
          </p>
          
          {!isConfigured && (
            <form onSubmit={handleSubmit} className="mt-3 space-y-2">
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter OpenRouter API key..."
                    className="w-full text-xs border border-blue-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showKey ? '🙈' : '👁️'}
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!apiKey.trim() || isTestingConnection}
                  className="bg-blue-500 text-white px-4 py-2 rounded text-xs hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isTestingConnection ? 'Testing...' : 'Connect'}
                </button>
              </div>
              <p className="text-xs text-blue-500">
                Get your free API key at{' '}
                <a 
                  href="https://openrouter.ai/keys" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:text-blue-700"
                >
                  openrouter.ai/keys
                </a>
              </p>
            </form>
          )}

          {isConfigured && (
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-green-600 flex items-center space-x-1">
                <span>✅</span>
                <span>AI responses active</span>
              </span>
              <button
                onClick={() => onAPIKeySet('')}
                className="text-xs text-blue-600 hover:text-blue-800 underline"
              >
                Disconnect
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

APIKeyInput.propTypes = {
  onAPIKeySet: PropTypes.func.isRequired,
  currentKey: PropTypes.string,
  isTestingConnection: PropTypes.bool
}

export default APIKeyInput