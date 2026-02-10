require('dotenv').config();
const express = require('express');
const { limiter, helmet, cors, errorHandler } = require('./middleware/security');
const bfhlRoute = require('./routes/bfhl');
const healthRoute = require('./routes/health');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet);
app.use(cors);
app.use(limiter);
app.use(express.json());

app.use('/bfhl', bfhlRoute);
app.use('/health', healthRoute);

app.use((req, res) => {
    res.status(404).json({
        is_success: false,
        error: 'Endpoint not found'
    });
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📧 Official Email: ${process.env.OFFICIAL_EMAIL || 'Not configured'}`);
    console.log(`🤖 Gemini API: ${process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here' ? 'Configured' : 'Not configured'}`);
});

module.exports = app;
