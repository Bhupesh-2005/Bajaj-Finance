# BFHL API - Quick Reference

## 🚀 Quick Start

### Local Testing
```bash
# Install dependencies
npm install

# Configure environment
# Edit .env and add your email and Gemini API key

# Start server
npm start

# Run tests
node test.js
node test-edge-cases.js
```

---

## 📡 API Endpoints

### Health Check
```bash
GET /health
```
Response:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

### Operations
```bash
POST /bfhl
Content-Type: application/json
```

**Fibonacci:**
```json
{"fibonacci": 7}
→ {"is_success": true, "official_email": "...", "data": [0,1,1,2,3,5,8]}
```

**Prime:**
```json
{"prime": [2,4,7,9,11]}
→ {"is_success": true, "official_email": "...", "data": [2,7,11]}
```

**LCM:**
```json
{"lcm": [12,18,24]}
→ {"is_success": true, "official_email": "...", "data": 72}
```

**HCF:**
```json
{"hcf": [24,36,60]}
→ {"is_success": true, "official_email": "...", "data": 12}
```

**AI:**
```json
{"AI": "What is the capital of France?"}
→ {"is_success": true, "official_email": "...", "data": "Paris"}
```

---

## ⚙️ Environment Variables

Required in `.env`:
```env
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
```

Optional:
```env
PORT=3000
NODE_ENV=production
```

---

## 🚀 Deployment

### Render (Recommended)
1. Push to GitHub
2. Create Render account
3. New Web Service → Connect repo
4. Add environment variables
5. Deploy

### Railway
1. Push to GitHub
2. Create Railway account
3. New Project → Deploy from GitHub
4. Add environment variables
5. Generate domain

### Vercel
```bash
npm i -g vercel
vercel
# Add env vars in dashboard
vercel --prod
```

---

## 📚 Documentation Files

- `README.md` - Complete API documentation
- `DEPLOYMENT.md` - Step-by-step deployment guide
- `TESTING.md` - Test results summary
- `.env.example` - Environment variable template

---

## ✅ Checklist Before Deployment

- [ ] Update `.env` with your Chitkara email
- [ ] Get Gemini API key
- [ ] Test locally (`npm start`)
- [ ] Run all tests
- [ ] Push to GitHub
- [ ] Deploy to platform
- [ ] Add environment variables
- [ ] Test deployed endpoints

---

## 🔗 Important Links

- Get Gemini API Key: https://makersuite.google.com/app/apikey
- Render: https://render.com
- Railway: https://railway.app
- Vercel: https://vercel.com

---

## 📊 Project Status

✅ All features implemented
✅ All tests passing (18/18)
✅ Security configured
✅ Documentation complete
✅ Ready for deployment
