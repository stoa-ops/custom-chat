import PropTypes from 'prop-types'

function ChatMessage({ message, isOwn = false }) {
  const isAI = message.isAI || false
  
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`message-bubble ${
          isOwn 
            ? 'message-bubble-own' 
            : isAI 
              ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-gray-800 rounded-bl-none border border-purple-200' 
              : 'message-bubble-other'
        }`}
      >
        {isAI && (
          <div className="flex items-center space-x-1 mb-1">
            <span className="text-xs">🤖</span>
            <span className="text-xs font-medium text-purple-700">AI Assistant</span>
          </div>
        )}
        <p className="text-sm leading-relaxed">{message.text}</p>
        <div className="flex items-center justify-between mt-1">
          <p className={`text-xs ${isOwn ? 'text-blue-100' : isAI ? 'text-purple-600' : 'text-gray-500'}`}>
            {message.timestamp}
          </p>
          {message.model && (
            <span className="text-xs text-purple-500 ml-2">
              {message.model.split('/').pop()}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

ChatMessage.propTypes = {
  message: PropTypes.shape({
    text: PropTypes.string.isRequired,
    timestamp: PropTypes.string.isRequired,
  }).isRequired,
  isOwn: PropTypes.bool,
}

export default ChatMessage