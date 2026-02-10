const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAI() {
    console.log('🤖 Testing Gemini AI Integration\n');

    const questions = [
        "What is the capital of France?",
        "What is the capital of India?",
        "What is the capital of Japan?",
        "What color is the sky?",
        "What is 2+2?"
    ];

    for (const question of questions) {
        try {
            console.log(`\n❓ Question: "${question}"`);
            const response = await axios.post(`${BASE_URL}/bfhl`, { AI: question });
            console.log(`✅ Answer: "${response.data.data}"`);
            console.log(`   Full response:`, response.data);
        } catch (error) {
            console.error(`❌ Error: ${error.message}`);
            if (error.response) {
                console.error(`   Status: ${error.response.status}`);
                console.error(`   Response:`, error.response.data);
            }
        }
    }
}

testAI();
