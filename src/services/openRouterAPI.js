// OpenRouter API Service
const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions'

// Configuration
const DEFAULT_MODEL = 'anthropic/claude-3-haiku'
const DEFAULT_MAX_TOKENS = 500
const DEFAULT_TEMPERATURE = 0.7

class OpenRouterAPI {
  constructor(apiKey) {
    this.apiKey = apiKey
    this.isConfigured = !!apiKey
  }

  async sendMessage(message, conversationHistory = []) {
    if (!this.isConfigured) {
      throw new Error('OpenRouter API key not configured')
    }

    try {
      // Build conversation context
      const messages = [
        {
          role: 'system',
          content: 'You are a helpful AI assistant in a chat application. Be friendly, concise, and engaging. Keep responses under 100 words unless specifically asked for detailed information.'
        },
        ...conversationHistory.map(msg => ({
          role: msg.isOwn ? 'user' : 'assistant',
          content: msg.text
        })),
        {
          role: 'user',
          content: message
        }
      ]

      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'React Chat App'
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: messages,
          max_tokens: DEFAULT_MAX_TOKENS,
          temperature: DEFAULT_TEMPERATURE,
          stream: false
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error?.message || `API request failed with status ${response.status}`)
      }

      const data = await response.json()
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid response format from API')
      }

      return {
        text: data.choices[0].message.content.trim(),
        model: data.model || DEFAULT_MODEL,
        usage: data.usage
      }

    } catch (error) {
      console.error('OpenRouter API Error:', error)
      
      // Handle specific error types
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error - please check your internet connection')
      }
      
      if (error.message.includes('401')) {
        throw new Error('Invalid API key - please check your OpenRouter configuration')
      }
      
      if (error.message.includes('429')) {
        throw new Error('Rate limit exceeded - please wait a moment before trying again')
      }
      
      throw error
    }
  }

  // Test API connection
  async testConnection() {
    try {
      await this.sendMessage('Hello')
      return { success: true, message: 'Connection successful' }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }

  // Get available models (if API supports it)
  async getAvailableModels() {
    if (!this.isConfigured) {
      throw new Error('OpenRouter API key not configured')
    }

    try {
      const response = await fetch('https://openrouter.ai/api/v1/models', {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        }
      })

      if (response.ok) {
        const data = await response.json()
        return data.data || []
      }
      
      return []
    } catch (error) {
      console.warn('Could not fetch available models:', error)
      return []
    }
  }
}

// Singleton instance
let apiInstance = null

// Factory function to create/get API instance
export const getOpenRouterAPI = (apiKey) => {
  if (!apiInstance || (apiKey && apiInstance.apiKey !== apiKey)) {
    apiInstance = new OpenRouterAPI(apiKey)
  }
  return apiInstance
}

// Export default instance
export default OpenRouterAPI