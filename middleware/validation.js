function validateBFHLRequest(req, res, next) {
    const body = req.body;

    if (!body || typeof body !== 'object') {
        return res.status(400).json({
            is_success: false,
            error: 'Request body must be a valid JSON object'
        });
    }

    const keys = Object.keys(body);

    if (keys.length === 0) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain exactly one operation key'
        });
    }

    if (keys.length > 1) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain exactly one operation key. Multiple keys found: ' + keys.join(', ')
        });
    }

    const key = keys[0];
    const value = body[key];

    switch (key) {
        case 'fibonacci':
            if (!Number.isInteger(value)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Fibonacci value must be an integer'
                });
            }
            if (value < 0) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Fibonacci value must be non-negative'
                });
            }
            if (value > 1000) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Fibonacci value too large (max: 1000)'
                });
            }
            break;

        case 'prime':
            if (!Array.isArray(value)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Prime value must be an array'
                });
            }
            if (value.length === 0) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Prime array cannot be empty'
                });
            }
            if (!value.every(num => Number.isInteger(num))) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Prime array must contain only integers'
                });
            }
            if (value.some(num => num < 0)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'Prime array cannot contain negative numbers'
                });
            }
            break;

        case 'lcm':
            if (!Array.isArray(value)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'LCM value must be an array'
                });
            }
            if (value.length === 0) {
                return res.status(422).json({
                    is_success: false,
                    error: 'LCM array cannot be empty'
                });
            }
            if (!value.every(num => Number.isInteger(num))) {
                return res.status(422).json({
                    is_success: false,
                    error: 'LCM array must contain only integers'
                });
            }
            if (value.some(num => num <= 0)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'LCM array must contain only positive integers'
                });
            }
            break;

        case 'hcf':
            if (!Array.isArray(value)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'HCF value must be an array'
                });
            }
            if (value.length === 0) {
                return res.status(422).json({
                    is_success: false,
                    error: 'HCF array cannot be empty'
                });
            }
            if (!value.every(num => Number.isInteger(num))) {
                return res.status(422).json({
                    is_success: false,
                    error: 'HCF array must contain only integers'
                });
            }
            if (value.some(num => num <= 0)) {
                return res.status(422).json({
                    is_success: false,
                    error: 'HCF array must contain only positive integers'
                });
            }
            break;

        case 'AI':
            if (typeof value !== 'string') {
                return res.status(422).json({
                    is_success: false,
                    error: 'AI value must be a string'
                });
            }
            if (value.trim().length === 0) {
                return res.status(422).json({
                    is_success: false,
                    error: 'AI question cannot be empty'
                });
            }
            if (value.length > 500) {
                return res.status(422).json({
                    is_success: false,
                    error: 'AI question too long (max: 500 characters)'
                });
            }
            break;

        default:
            return res.status(400).json({
                is_success: false,
                error: `Invalid operation: ${key}. Supported operations: fibonacci, prime, lcm, hcf, AI`
            });
    }

    next();
}

module.exports = {
    validateBFHLRequest
};
