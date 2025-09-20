// Gemini API Test Script
// Run this in browser console to test API connectivity

const testGeminiAPI = async () => {
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    console.log('❌ No API key configured');
    return 'no_key';
  }
  
  try {
    const testUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
    
    const response = await fetch(testUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: "Say 'API Working!' if you can respond."
          }]
        }]
      })
    });
    
    if (response.ok) {
      console.log('✅ Gemini API is working properly');
      return 'working';
    } else if (response.status === 503) {
      console.log('⏳ Gemini API temporarily overloaded (503)');
      return 'overloaded';
    } else if (response.status === 429) {
      console.log('🚫 Rate limit exceeded (429)');
      return 'rate_limited';
    } else {
      console.log(`❌ API Error: ${response.status} ${response.statusText}`);
      return 'error';
    }
  } catch (error) {
    console.log('❌ Network error:', error);
    return 'network_error';
  }
};

// Export for use in ContentCraft AI
window.testGeminiAPI = testGeminiAPI;

console.log('🧪 Gemini API test function loaded. Run testGeminiAPI() to check status.');