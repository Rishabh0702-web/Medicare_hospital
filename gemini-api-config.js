// ========================================
// Gemini API Configuration
// ========================================
// 
// INSTRUCTIONS:
// 1. Get your API key from: https://aistudio.google.com/app/apikey
// 2. Replace 'YOUR_GEMINI_API_KEY_HERE' with your actual API key
// 3. Save this file
// 4. Refresh your browser
//
// Example:
// window.GEMINI_API_KEY = 'AIzaSyABC123def456GHI789jkl012MNO345pqr';
//
// ========================================

// PASTE YOUR GEMINI API KEY HERE (between the quotes):
window.GEMINI_API_KEY = 'AIzaSyCa9hI8l42rtl_UkqWZRYdiQSAa49R28h4';

// API endpoint - Using latest Gemini 2.5 Flash model (fastest and most capable)
window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// ========================================
// Available Models (uncomment ONE to use):
// ========================================
// window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent';
// window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
// window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent';
// window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
// window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-8b:generateContent';

console.log('✅ Gemini API configuration loaded')
