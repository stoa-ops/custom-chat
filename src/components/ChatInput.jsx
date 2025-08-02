import { useState } from 'react'
import PropTypes from 'prop-types'

function ChatInput({ onSendMessage, disabled = false }) {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const isDisabled = disabled || !message.trim()

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <form onSubmit={handleSubmit} className="flex space-x-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={disabled ? "AI is thinking..." : "Type your message..."}
          className="chat-input"
          autoComplete="off"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="send-button"
        >
          {disabled ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  )
}

ChatInput.propTypes = {
  onSendMessage: PropTypes.func.isRequired,
}

export default ChatInput