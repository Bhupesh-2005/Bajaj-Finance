const axios = require('axios');

async function testGeminiDirect() {
    const apiKey = 'AIzaSyBqOeJes8gFURFDVdVUq3OSMv-DABE1OVo';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    console.log('🧪 Testing Gemini API directly...\n');
    console.log('URL:', url.replace(apiKey, 'API_KEY_HIDDEN'));

    try {
        const response = await axios.post(url, {
            contents: [{
                parts: [{
                    text: 'Answer with ONLY ONE WORD: What is the capital of France?'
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
            timeout: 10000
        });

        console.log('✅ Success!');
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('❌ Error:', error.message);
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

testGeminiDirect();
