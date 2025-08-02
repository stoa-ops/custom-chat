import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import ChatMessage from './ChatMessage'
import LoadingMessage from './LoadingMessage'
import ErrorMessage from './ErrorMessage'

function MessageList({ messages, isLoading, error, onRetryLastMessage }) {
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading, error])

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
      {messages.length === 0 && !isLoading && !error ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <div className="text-4xl mb-4">💬</div>
            <p className="text-lg">No messages yet</p>
            <p className="text-sm">Start the conversation!</p>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isOwn={message.isOwn}
            />
          ))}
          
          {isLoading && <LoadingMessage />}
          
          {error && (
            <ErrorMessage 
              error={error} 
              onRetry={onRetryLastMessage}
            />
          )}
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

MessageList.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      text: PropTypes.string.isRequired,
      timestamp: PropTypes.string.isRequired,
      isOwn: PropTypes.bool.isRequired,
    })
  ).isRequired,
}

export default MessageList