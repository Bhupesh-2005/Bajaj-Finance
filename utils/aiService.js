const axios = require('axios');

async function getAIAnswer(question) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error('Gemini API key not configured');
    }

    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

        const response = await axios.post(url, {
            contents: [{
                parts: [{
                    text: `Answer the following question with ONLY ONE WORD. Do not provide any explanation, just the single word answer.\n\nQuestion: ${question}\n\nAnswer:`
                }]
            }],
            generationConfig: {
                temperature: 0.1,
                maxOutputTokens: 10,
            }
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000 // 10 second timeout
        });

        if (response.data &&
            response.data.candidates &&
            response.data.candidates[0] &&
            response.data.candidates[0].content &&
            response.data.candidates[0].content.parts &&
            response.data.candidates[0].content.parts[0]) {

            let answer = response.data.candidates[0].content.parts[0].text.trim();

            // Extract first word if multiple words returned
            answer = answer.split(/\s+/)[0];

            // Remove any punctuation
            answer = answer.replace(/[.,!?;:]/g, '');

            return answer;
        }

        throw new Error('Invalid response from Gemini API');

    } catch (error) {
        if (error.response) {
            // API returned an error
            console.error('Gemini API Error:', error.response.data);
            throw new Error(`AI service error: ${error.response.status}`);
        } else if (error.request) {
            // Request made but no response
            console.error('No response from Gemini API');
            throw new Error('AI service unavailable');
        } else {
            // Other errors
            console.error('AI Service Error:', error.message);
            throw error;
        }
    }
}

module.exports = {
    getAIAnswer
};
