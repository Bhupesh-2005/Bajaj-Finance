const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function quickTest() {
    console.log('🧪 Quick API Test\n');

    try {
        console.log('1. Testing GET /health');
        const health = await axios.get(`${BASE_URL}/health`);
        console.log('✅ Health:', health.data);

        console.log('\n2. Testing Fibonacci');
        const fib = await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 7 });
        console.log('✅ Fibonacci:', fib.data);

        console.log('\n3. Testing Prime');
        const prime = await axios.post(`${BASE_URL}/bfhl`, { prime: [2, 4, 7, 9, 11] });
        console.log('✅ Prime:', prime.data);

        console.log('\n4. Testing LCM');
        const lcm = await axios.post(`${BASE_URL}/bfhl`, { lcm: [12, 18, 24] });
        console.log('✅ LCM:', lcm.data);

        console.log('\n5. Testing HCF');
        const hcf = await axios.post(`${BASE_URL}/bfhl`, { hcf: [24, 36, 60] });
        console.log('✅ HCF:', hcf.data);

        console.log('\n✅ All tests passed!');
    } catch (error) {
        console.error('❌ Error:', error.message);
        if (error.response) {
            console.error('Response:', error.response.data);
        }
    }
}

quickTest();
