# Gemini API Troubleshooting Guide

## The Problem
Getting 404 "model not found" error when trying to use Gemini API.

## Tried Configurations
1. ❌ `v1beta/models/gemini-pro` - NOT FOUND
2. ❌ `v1/models/gemini-pro` - NOT FOUND  
3. ❌ `v1beta/models/gemini-1.5-flash` - NOT FOUND
4. ❌ `v1/models/gemini-1.5-flash` - NOT FOUND
5. ❌ `v1alpha/models/gemini-2.0-flash-exp` - NOT FOUND
6. ❌ `v1beta/models/gemini-1.5-flash-002` - NOT FOUND
7. ⏳ `v1beta/models/gemini-1.5-flash-latest` - TESTING NOW

## Possible Solutions

### Solution 1: Check Available Models
Your API key might only have access to certain models. To check what's available:

1. Open browser console (F12)
2. Paste this code:

```javascript
fetch('https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyCa9hI8l42rtl_UkqWZRYdiQSAa49R28h4')
  .then(r => r.json())
  .then(data => {
    console.log('Available Models:');
    data.models.forEach(m => {
      if (m.supportedGenerationMethods?.includes('generateContent')) {
        console.log('✅', m.name);
      }
    });
  })
  .catch(e => console.error('Error:', e));
```

This will show you exactly which models your API key can access.

### Solution 2: Create New API Key
Your current key might have restrictions:
1. Go to https://aistudio.google.com/app/apikey
2. Delete the old key
3. Create a NEW API key
4. Make sure NO restrictions are set
5. Replace in firebase-config.js

### Solution 3: Use Different API Version
Try the production v1 API instead of v1beta:
```javascript
window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent';
```

### Solution 4: Check API Quotas
- Go to https://console.cloud.google.com/
- Check if you have any billing issues
- Verify API quotas aren't exceeded

### Solution 5: Regional Restrictions
Some regions may not have access to certain models. Try:
- Using a VPN to a different region
- Creating a new Google Cloud project in a different region

## Next Steps
1. Try the console command above to see available models
2. Share the output with me
3. We'll use the exact model name that works for your account
