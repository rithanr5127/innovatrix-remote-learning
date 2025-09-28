# 🚀 INNOVATRIX Deployment Guide

## Quick Deployment Options

### 1. Vercel (Recommended)

#### Option A: Vercel CLI (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
npm run deploy:vercel
```

#### Option B: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Import the project
4. Vercel will auto-detect Vite and deploy

### 2. Manual Vercel Deployment
```bash
# Build locally
npm run build

# Deploy with Vercel CLI
vercel --prod --local-config vercel.json
```

### 3. GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Deploy
npm run deploy:gh-pages
```

## 🔧 Build Commands

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Deploy to Vercel**: `npm run deploy:vercel`
- **Deploy to GitHub Pages**: `npm run deploy:gh-pages`

## 📋 Pre-Deployment Checklist

- [x] Build configuration (vercel.json)
- [x] Deployment scripts in package.json
- [x] Project name updated
- [x] Homepage URL configured
- [ ] Test build locally: `npm run build && npm run preview`
- [ ] Check all routes work correctly
- [ ] Verify responsive design
- [ ] Test code playground functionality

## 🌐 Environment Variables

No environment variables required - this is a fully client-side application.

## 📱 Features to Test After Deployment

1. **Authentication System**
   - Student/Teacher/Admin login
   - Role-based navigation

2. **Code Playground**
   - HTML/CSS/JavaScript tabs
   - Code execution and preview
   - Error handling
   - Line numbers display

3. **Responsive Design**
   - Mobile navigation
   - Tablet layout
   - Desktop experience

4. **Offline Functionality**
   - LocalStorage persistence
   - Cached resources

## 🔗 Suggested Domain Names

- `innovatrix-edu.vercel.app`
- `rural-learning-platform.vercel.app`
- `remote-education-hub.vercel.app`
- `digital-classroom.vercel.app`

## 📊 Performance Optimization

The app is already optimized for rural/low-bandwidth environments:
- Lightweight bundle size
- Efficient caching
- Offline-first approach
- Progressive loading

## 🆘 Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Routing Issues
- Ensure `vercel.json` has the rewrite rule for SPA
- Check that all routes are properly configured

### Code Playground Not Working
- Verify iframe sandbox permissions
- Check browser console for errors
- Test in different browsers
