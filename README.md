# BFHL REST API

Production-ready REST API with mathematical operations and AI integration built with Node.js and Express.

## 🚀 Live Deployment

- **POST /bfhl**: `https://your-app.onrender.com/bfhl`
- **GET /health**: `https://your-app.onrender.com/health`
- **GitHub Repository**: `https://github.com/yourusername/bfhl-api`

> **Note**: Update the above URLs after deployment

## 📋 API Documentation

### POST /bfhl

Performs mathematical operations or AI-powered question answering.

**Request Format**: Send exactly ONE of the following operations:

#### 1. Fibonacci Sequence
```json
{
  "fibonacci": 7
}
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

#### 2. Prime Number Filter
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 7, 11]
}
```

#### 3. Least Common Multiple (LCM)
```json
{
  "lcm": [12, 18, 24]
}
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

#### 4. Highest Common Factor (HCF)
```json
{
  "hcf": [24, 36, 60]
}
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

#### 5. AI Question Answering
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```
**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

### GET /health

Health check endpoint.

**Response**:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

## ⚠️ Error Responses

All errors return `is_success: false` with appropriate HTTP status codes:

- **400**: Bad Request (invalid format, multiple keys)
- **422**: Unprocessable Entity (invalid data types, empty arrays, negative values)
- **429**: Too Many Requests (rate limit exceeded)
- **500**: Internal Server Error
- **503**: Service Unavailable (AI service down)

**Example Error**:
```json
{
  "is_success": false,
  "error": "Request must contain exactly one operation key"
}
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Local Development

1. **Clone the repository**:
```bash
git clone https://github.com/yourusername/bfhl-api.git
cd bfhl-api
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure environment variables**:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
PORT=3000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Start the server**:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

5. **Test the API**:
```bash
# Health check
curl http://localhost:3000/health

# Fibonacci test
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

## 🚀 Deployment Guide

### Deploy to Render

1. **Create account** at [render.com](https://render.com)

2. **Create new Web Service**:
   - Connect your GitHub repository
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **Add Environment Variables**:
   - `OFFICIAL_EMAIL`: Your Chitkara email
   - `GEMINI_API_KEY`: Your Gemini API key
   - `NODE_ENV`: `production`

4. **Deploy**: Render will automatically deploy your app

5. **Get your URL**: `https://your-app-name.onrender.com`

### Alternative: Deploy to Railway

1. **Create account** at [railway.app](https://railway.app)
2. **New Project** → Deploy from GitHub
3. **Add environment variables** in Settings
4. **Deploy** and get your URL

### Alternative: Deploy to Vercel

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Add environment variables** in Vercel dashboard

## 🔒 Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Helmet**: Security headers protection
- **CORS**: Configured for public API access
- **Input Validation**: Comprehensive validation for all inputs
- **Error Sanitization**: No sensitive data leakage in production

## 🧪 Testing

### Test All Operations

```bash
# Fibonacci
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"fibonacci": 10}'

# Prime
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"prime": [1,2,3,4,5,6,7,8,9,10]}'

# LCM
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"lcm": [12, 15, 20]}'

# HCF
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"hcf": [48, 64, 80]}'

# AI
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"AI": "What is the capital of France?"}'
```

### Test Error Cases

```bash
# Multiple keys (should fail)
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"fibonacci": 5, "prime": [2,3]}'

# Empty array (should fail)
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"prime": []}'

# Negative value (should fail)
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d '{"fibonacci": -5}'
```

## 📁 Project Structure

```
bfhl-api/
├── server.js              # Main application entry
├── package.json           # Dependencies
├── .env                   # Environment variables (not in git)
├── .env.example          # Environment template
├── middleware/
│   ├── security.js       # Rate limiting, helmet, CORS
│   └── validation.js     # Input validation
├── routes/
│   ├── bfhl.js          # POST /bfhl endpoint
│   └── health.js        # GET /health endpoint
└── utils/
    ├── mathOperations.js # Math functions
    └── aiService.js      # Gemini AI integration
```

## 🤖 AI Integration

Uses Google Gemini API for question answering:
- Configured for single-word responses
- 10-second timeout protection
- Graceful error handling
- Automatic word extraction

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 3000) |
| `OFFICIAL_EMAIL` | Your Chitkara email | Yes |
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | No (default: 900000) |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | No (default: 100) |

## 📄 License

MIT

## 👤 Author

Your Name - Chitkara University

---

**Built with ❤️ for BFHL Challenge**
