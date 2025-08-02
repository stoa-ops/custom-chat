import { useState, useCallback, useEffect } from 'react'
import MessageList from './components/MessageList'
import ChatInput from './components/ChatInput'
import APIKeyInput from './components/APIKeyInput'
import { getOpenRouterAPI } from './services/openRouterAPI'

const initialMessages = [
  {
    id: 1,
    text: "Hello! Welcome to the AI-powered chat app! 👋",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isOwn: false,
    isAI: false
  },
  {
    id: 2,
    text: "Configure your OpenRouter API key above to enable intelligent AI responses, or chat with simple auto-replies.",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isOwn: false,
    isAI: false
  }
]

// Fallback auto-replies when AI is not configured
const getAutoReply = (messageText) => {
  const text = messageText.toLowerCase()
  
  if (text.includes('hello') || text.includes('hi')) {
    return "Hello there! Nice to meet you! 👋 (Configure AI for smarter responses)"
  } else if (text.includes('how') && text.includes('you')) {
    return "I'm doing great, thanks for asking! How are you? 😄"
  } else if (text.includes('help')) {
    return "I'm here to help! Set up AI for intelligent assistance. 🤝"
  } else if (text.includes('bye') || text.includes('goodbye')) {
    return "Goodbye! Have a wonderful day! 👋✨"
  } else if (text.includes('time')) {
    return `The current time is ${new Date().toLocaleTimeString()}! ⏰`
  } else if (text.includes('ai') || text.includes('smart')) {
    return "Configure your OpenRouter API key above to enable AI responses! 🤖"
  } else {
    return "Thanks for your message! 😊 (Enable AI for intelligent responses)"
  }
}

function App() {
  const [messages, setMessages] = useState(initialMessages)
  const [apiKey, setApiKey] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isTestingConnection, setIsTestingConnection] = useState(false)
  const [lastUserMessage, setLastUserMessage] = useState('')

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('openrouter-api-key')
    if (savedApiKey) {
      setApiKey(savedApiKey)
    }
  }, [])

  const handleAPIKeySet = useCallback(async (newApiKey) => {
    if (!newApiKey) {
      // Disconnect
      setApiKey('')
      localStorage.removeItem('openrouter-api-key')
      return
    }

    setIsTestingConnection(true)
    setError('')

    try {
      const api = getOpenRouterAPI(newApiKey)
      const testResult = await api.testConnection()
      
      if (testResult.success) {
        setApiKey(newApiKey)
        localStorage.setItem('openrouter-api-key', newApiKey)
        
        // Add success message
        const successMessage = {
          id: Date.now(),
          text: "🎉 AI is now connected! Ask me anything and I'll provide intelligent responses.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOwn: false,
          isAI: true,
          model: 'system'
        }
        setMessages(prev => [...prev, successMessage])
      } else {
        setError(`Connection failed: ${testResult.message}`)
      }
    } catch (err) {
      setError(`Configuration error: ${err.message}`)
    } finally {
      setIsTestingConnection(false)
    }
  }, [])

  const sendAIMessage = useCallback(async (messageText, conversationHistory) => {
    if (!apiKey) return null

    try {
      const api = getOpenRouterAPI(apiKey)
      const response = await api.sendMessage(messageText, conversationHistory)
      
      return {
        id: Date.now() + 1,
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: false,
        isAI: true,
        model: response.model
      }
    } catch (err) {
      throw new Error(err.message)
    }
  }, [apiKey])

  const handleSendMessage = useCallback(async (messageText) => {
    setError('') // Clear any existing errors
    setLastUserMessage(messageText)
    
    // Add user message immediately
    const userMessage = {
      id: Date.now(),
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    }
    
    setMessages(prev => [...prev, userMessage])

    // Get conversation history (last 10 messages for context)
    const conversationHistory = messages.slice(-10)

    if (apiKey) {
      // AI-powered response
      setIsLoading(true)
      
      try {
        const aiResponse = await sendAIMessage(messageText, conversationHistory)
        if (aiResponse) {
          setMessages(prev => [...prev, aiResponse])
        }
      } catch (err) {
        console.error('AI Response Error:', err)
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    } else {
      // Fallback auto-reply
      const delay = 500 + Math.random() * 1000 // 0.5-1.5 seconds
      setTimeout(() => {
        const autoReply = {
          id: Date.now() + 1,
          text: getAutoReply(messageText),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOwn: false,
          isAI: false
        }
        setMessages(prev => [...prev, autoReply])
      }, delay)
    }
  }, [apiKey, messages, sendAIMessage])

  const handleRetryLastMessage = useCallback(() => {
    if (lastUserMessage) {
      setError('')
      handleSendMessage(lastUserMessage)
    }
  }, [lastUserMessage, handleSendMessage])

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">🤖</span>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-800">AI Chat App</h1>
            <p className="text-sm text-gray-500">
              {apiKey ? 'AI-powered responses enabled' : 'Configure AI or use simple auto-replies'}
            </p>
          </div>
        </div>
      </header>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 bg-white border-b">
          <APIKeyInput 
            onAPIKeySet={handleAPIKeySet}
            currentKey={apiKey}
            isTestingConnection={isTestingConnection}
          />
        </div>
        
        <MessageList 
          messages={messages}
          isLoading={isLoading}
          error={error}
          onRetryLastMessage={handleRetryLastMessage}
        />
        
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isLoading}
        />
      </div>
    </div>
  )
}

export default App