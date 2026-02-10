# BFHL API Deployment Guide

## 🚀 Quick Deployment Steps

### Option 1: Deploy to Render (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: BFHL API"
   git branch -M main
   git remote add origin https://github.com/yourusername/bfhl-api.git
   git push -u origin main
   ```

2. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

3. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `bfhl-api` (or your choice)
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free

4. **Add Environment Variables**
   - Go to "Environment" tab
   - Add these variables:
     ```
     OFFICIAL_EMAIL=your.email@chitkara.edu.in
     GEMINI_API_KEY=your_gemini_api_key_here
     NODE_ENV=production
     ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)
   - Your URL: `https://your-app-name.onrender.com`

6. **Test Deployment**
   ```bash
   # Health check
   curl https://your-app-name.onrender.com/health
   
   # Test endpoint
   curl -X POST https://your-app-name.onrender.com/bfhl \
     -H "Content-Type: application/json" \
     -d '{"fibonacci": 7}'
   ```

---

### Option 2: Deploy to Railway

1. **Push to GitHub** (same as above)

2. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

3. **Deploy**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway auto-detects Node.js

4. **Add Environment Variables**
   - Go to "Variables" tab
   - Add:
     ```
     OFFICIAL_EMAIL=your.email@chitkara.edu.in
     GEMINI_API_KEY=your_gemini_api_key_here
     NODE_ENV=production
     ```

5. **Get URL**
   - Go to "Settings" → "Generate Domain"
   - Your URL: `https://your-app.up.railway.app`

---

### Option 3: Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow Prompts**
   - Login to Vercel
   - Set up project
   - Deploy

4. **Add Environment Variables**
   - Go to Vercel dashboard
   - Project Settings → Environment Variables
   - Add:
     ```
     OFFICIAL_EMAIL=your.email@chitkara.edu.in
     GEMINI_API_KEY=your_gemini_api_key_here
     NODE_ENV=production
     ```

5. **Redeploy**
   ```bash
   vercel --prod
   ```

---

## 📝 Before Deployment Checklist

- [ ] Update `.env` with your Chitkara email
- [ ] Get Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- [ ] Test all endpoints locally
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Choose deployment platform
- [ ] Deploy and configure environment variables
- [ ] Test deployed endpoints
- [ ] Update README.md with live URLs

---

## 🧪 Post-Deployment Testing

After deployment, test all endpoints:

```bash
# Replace YOUR_URL with your actual deployment URL
export API_URL="https://your-app-name.onrender.com"

# Health check
curl $API_URL/health

# Fibonacci
curl -X POST $API_URL/bfhl -H "Content-Type: application/json" -d '{"fibonacci": 7}'

# Prime
curl -X POST $API_URL/bfhl -H "Content-Type: application/json" -d '{"prime": [2,4,7,9,11]}'

# LCM
curl -X POST $API_URL/bfhl -H "Content-Type: application/json" -d '{"lcm": [12,18,24]}'

# HCF
curl -X POST $API_URL/bfhl -H "Content-Type: application/json" -d '{"hcf": [24,36,60]}'

# AI (if API key configured)
curl -X POST $API_URL/bfhl -H "Content-Type: application/json" -d '{"AI": "What is the capital of France?"}'
```

---

## 🔑 Getting Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key
5. Add to environment variables

---

## ⚠️ Important Notes

- **Free Tier Limitations**:
  - Render: May sleep after 15 min of inactivity
  - Railway: 500 hours/month free
  - Vercel: Serverless, no sleep

- **Environment Variables**: Never commit `.env` to GitHub

- **API Key Security**: Keep Gemini API key private

- **Rate Limiting**: Default is 100 requests per 15 minutes

---

## 📊 Monitoring

### Render
- View logs in dashboard
- Monitor requests and errors
- Check deployment status

### Railway
- Real-time logs in dashboard
- Usage metrics
- Deployment history

### Vercel
- Function logs
- Analytics dashboard
- Performance metrics

---

## 🐛 Troubleshooting

### Server won't start
- Check environment variables are set
- Verify Node.js version (18+)
- Check build logs

### AI endpoint fails
- Verify Gemini API key is correct
- Check API key has not expired
- Ensure API key has proper permissions

### Rate limiting issues
- Adjust `RATE_LIMIT_MAX_REQUESTS` in environment
- Increase `RATE_LIMIT_WINDOW_MS`

---

## 📦 Final Submission

Provide these URLs:

1. **POST /bfhl**: `https://your-app.onrender.com/bfhl`
2. **GET /health**: `https://your-app.onrender.com/health`
3. **GitHub Repository**: `https://github.com/yourusername/bfhl-api`

---

**Good luck with your deployment! 🚀**
