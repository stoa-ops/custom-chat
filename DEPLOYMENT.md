# 🚀 Deployment Guide

## 📋 Overview
This AI Chat App can be deployed in multiple ways to suit different needs and hosting preferences.

## 🌐 Deployment Options

### 1. **GitHub Pages (Recommended for Static Hosting)**

#### Option A: Standalone HTML Version
```bash
# The easiest deployment - just serve index.html
# No build process required
```

1. Enable GitHub Pages in repository settings
2. Select "Deploy from a branch" 
3. Choose `main` branch and `/ (root)` folder
4. Your app will be available at: `https://stoa-ops.github.io/custom-chat`

#### Option B: Built React Version
```bash
# Build the React app and deploy to gh-pages branch
npm install
npm run build
npm run deploy  # Requires gh-pages package
```

### 2. **Vercel (Recommended for React Apps)**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/stoa-ops/custom-chat)

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Vite configuration
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy automatically on every push

### 3. **Netlify**

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/stoa-ops/custom-chat)

1. Connect GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Auto-deploy on git push

### 4. **Self-Hosted**

#### Simple HTTP Server
```bash
# For standalone version
python3 -m http.server 8080
# Access at http://localhost:8080

# Or with Node.js
npx serve .
```

#### Production Build
```bash
# Build optimized version
npm install
npm run build
npx serve dist
```

## 🔧 Environment Setup

### API Key Configuration
The app requires an OpenRouter API key for AI functionality:

1. **For Users**: Get API key at [openrouter.ai/keys](https://openrouter.ai/keys)
2. **Configuration**: Enter key through the web interface
3. **Storage**: Key is stored securely in browser localStorage

### Environment Variables (Optional)
For advanced deployment, you can set:
```bash
VITE_DEFAULT_MODEL=anthropic/claude-3-haiku
VITE_API_URL=https://openrouter.ai/api/v1/chat/completions
```

## 📁 File Structure for Deployment

```
├── index.html              # ✅ Main standalone app (ready to deploy)
├── src/                    # ✅ React components
├── package.json            # ✅ Dependencies and scripts
├── vite.config.js          # ✅ Build configuration
├── tailwind.config.js      # ✅ Styling configuration
├── README.md               # ✅ Documentation
├── AI-FEATURES.md          # ✅ AI feature guide
└── DEPLOYMENT.md           # ✅ This file
```

## 🔒 Security Considerations

### API Key Security
- ✅ **Client-side storage only** - keys never sent to your servers
- ✅ **User-provided** - no hardcoded keys in repository
- ✅ **HTTPS required** - OpenRouter API requires secure connections

### CORS Configuration
- ✅ **Pre-configured** - OpenRouter allows browser requests
- ✅ **Referrer headers** - Properly set for API requests

## 🧪 Testing Deployment

### Local Testing
```bash
# Test standalone version
python3 -m http.server 8080
# Visit: http://localhost:8080

# Test React version
npm run dev
# Visit: http://localhost:3000

# Test built version
npm run build && npx serve dist
```

### Production Testing
```bash
# Run automated tests
npm test

# Test AI functionality
node test-ai.cjs
```

## 📊 Performance Optimization

### Standalone Version
- ✅ **Single file** - `index.html` contains everything
- ✅ **CDN resources** - React, Tailwind loaded from CDN
- ✅ **Optimized** - Production React builds
- ✅ **Fast loading** - No build step required

### React Version
- ✅ **Vite optimization** - Fast builds and HMR
- ✅ **Code splitting** - Automatic chunking
- ✅ **Tree shaking** - Unused code removal
- ✅ **Asset optimization** - Minified CSS/JS

## 🌍 Domain Configuration

### Custom Domain (GitHub Pages)
1. Add `CNAME` file with your domain
2. Configure DNS A records to GitHub Pages IPs
3. Enable HTTPS in repository settings

### Custom Domain (Vercel/Netlify)
1. Add domain in platform dashboard
2. Configure DNS records as instructed
3. Automatic SSL certificate provisioning

## 📈 Monitoring

### Basic Analytics
- View deployment status in hosting platform
- Monitor API usage at OpenRouter dashboard
- Check browser console for client-side errors

### Advanced Monitoring
```bash
# Add to your hosting platform
- Error tracking (Sentry)
- Performance monitoring
- User analytics
```

---

## ✅ Quick Start for Different Platforms

| Platform | Command | URL |
|----------|---------|-----|
| **Local** | `python3 -m http.server 8080` | http://localhost:8080 |
| **GitHub Pages** | Push to main branch | https://stoa-ops.github.io/custom-chat |
| **Vercel** | Connect repo + deploy | https://custom-chat.vercel.app |
| **Netlify** | Connect repo + deploy | https://custom-chat.netlify.app |

**🎉 Your AI Chat App is ready to deploy!**