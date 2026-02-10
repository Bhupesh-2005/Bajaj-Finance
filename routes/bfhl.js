const express = require('express');
const router = express.Router();
const { validateBFHLRequest } = require('../middleware/validation');
const { generateFibonacci, filterPrimes, calculateLCM, calculateHCF } = require('../utils/mathOperations');
const { getAIAnswer } = require('../utils/aiService');

router.post('/', validateBFHLRequest, async (req, res) => {
    try {
        const officialEmail = process.env.OFFICIAL_EMAIL || 'student@chitkara.edu.in';
        const key = Object.keys(req.body)[0];
        const value = req.body[key];

        let data;

        switch (key) {
            case 'fibonacci':
                data = generateFibonacci(value);
                break;

            case 'prime':
                data = filterPrimes(value);
                break;

            case 'lcm':
                data = calculateLCM(value);
                break;

            case 'hcf':
                data = calculateHCF(value);
                break;

            case 'AI':
                try {
                    data = await getAIAnswer(value);
                } catch (aiError) {
                    return res.status(503).json({
                        is_success: false,
                        error: 'AI service temporarily unavailable. Please try again later.'
                    });
                }
                break;
        }

        res.status(200).json({
            is_success: true,
            official_email: officialEmail,
            data
        });

    } catch (error) {
        console.error('BFHL Error:', error);
        res.status(500).json({
            is_success: false,
            error: 'Internal server error'
        });
    }
});

module.exports = router;
