# 🤖 AI Chat App

A fully functional **AI-powered** chat interface built with React, Tailwind CSS, and OpenRouter API integration.

## 🚀 Quick Start

### Option 1: Standalone HTML (Recommended)
The easiest way to run the app - no installation required:

1. **HTTP Server Method:**
   ```bash
   cd /Users/migueealejandro/Code/zero-to-expert-challenge/week-one/#1/react-chat-working
   python3 -m http.server 8080
   ```
   Then open: http://localhost:8080/index.html

2. **Direct File Method:**
   Simply open `index.html` in your browser (drag and drop)

### Option 2: Vite Development Server
For development with hot reloading:

```bash
npm install
npm run dev
```

## ✨ Features

### 🤖 **AI-Powered**
- **OpenRouter API integration** with Claude 3 Haiku model
- **Intelligent responses** with conversation context
- **API key management** with secure storage
- **Automatic fallback** to simple replies when AI is disabled

### 💬 **Chat Interface**
- **Real-time messaging** with send/receive message bubbles
- **AI vs user message styling** - Purple gradients for AI responses
- **Loading states** with animated indicators
- **Error handling** with retry functionality
- **Auto-scroll** to newest messages

### 🎨 **User Experience**
- **Responsive design** that works on all devices
- **Modern UI** with Tailwind CSS styling
- **Keyboard shortcuts** (Enter to send)
- **Timestamps** on all messages
- **Message validation** (no empty messages)

## 🎯 Getting Started with AI

### **Step 1: Configure AI**
1. Get a free API key from [OpenRouter.ai/keys](https://openrouter.ai/keys)
2. Enter your API key in the blue configuration box
3. Click "Connect" and wait for confirmation

### **Step 2: Try AI Commands**
Once AI is configured, try these:
- "Hello, how are you?" → Intelligent conversation
- "Explain quantum computing" → Detailed explanations
- "Write a poem about coding" → Creative responses
- "Help me plan a project" → Practical assistance

### **Without AI (Fallback Mode)**
Simple auto-replies based on keywords:
- "Hello" or "Hi" → Greeting response
- "Help" → Assistance offer  
- "AI" → Prompt to configure AI

## 📁 Project Structure

```
react-chat-working/
├── index.html              # Standalone version (ready to use)
├── index-vite.html         # Vite version entry point
├── src/
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # React entry point
│   ├── index.css           # Tailwind CSS styles
│   └── components/
│       ├── ChatMessage.jsx # Individual message component
│       ├── MessageList.jsx # Message container
│       └── ChatInput.jsx   # Input field component
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── postcss.config.js       # PostCSS configuration
```

## 🛠 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run serve` - Start simple HTTP server
- `npm run preview` - Preview production build

## 🌐 Access URLs

- **Standalone:** http://localhost:8080/index.html
- **Vite Dev:** http://localhost:3000 (when running `npm run dev`)

## 📱 Browser Compatibility

Works in all modern browsers:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 💡 Technical Details

### **Frontend Stack**
- **React 18** with hooks (useState, useEffect, useRef, useCallback)
- **Tailwind CSS** for responsive styling
- **PropTypes** for type checking
- **ESLint** for code quality
- **Vite** for fast development

### **AI Integration**
- **OpenRouter API** for AI responses
- **Claude 3 Haiku** model (fast and intelligent)
- **Conversation context** management
- **Error handling** and retry logic
- **Secure API key** storage

### **Architecture**
- **Component-based** design
- **Service layer** for API calls
- **State management** with React hooks
- **Responsive design** with mobile-first approach
- **Progressive enhancement** (works without AI)

## 🚀 **Deployment**

### **GitHub Pages (Live Demo)**
🌐 **Live Demo:** [https://stoa-ops.github.io/custom-chat](https://stoa-ops.github.io/custom-chat)

### **Local Development**
```bash
git clone https://github.com/stoa-ops/custom-chat.git
cd custom-chat
python3 -m http.server 8080
# Visit: http://localhost:8080
```

### **React Development**
```bash
npm install
npm run dev
# Visit: http://localhost:3000
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment guide.

---

**Status:** ✅ **AI-powered and production-ready**  
**🌐 Repository:** [https://github.com/stoa-ops/custom-chat](https://github.com/stoa-ops/custom-chat)  
**Last Updated:** August 2, 2025