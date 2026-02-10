const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');

const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: {
        is_success: false,
        error: 'Too many requests from this IP, please try again later'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

const corsOptions = {
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    credentials: false
};

function errorHandler(err, req, res, next) {
    console.error('Error:', err);
    const isDevelopment = process.env.NODE_ENV === 'development';

    res.status(err.status || 500).json({
        is_success: false,
        error: isDevelopment ? err.message : 'Internal server error'
    });
}

module.exports = {
    limiter,
    helmet: helmet(),
    cors: cors(corsOptions),
    errorHandler
};
