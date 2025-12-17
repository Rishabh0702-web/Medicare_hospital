# 🔑 Gemini API Key Setup

## Quick Setup (3 Steps)

### 1. Get Your API Key
- Go to: **https://aistudio.google.com/app/apikey**
- Sign in with your Google account
- Click **"Create API Key"**
- Copy the key (starts with `AIza...`)

### 2. Paste Your API Key
- Open the file: **`gemini-api-config.js`**
- Find line 16: `window.GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';`
- Replace `YOUR_GEMINI_API_KEY_HERE` with your actual key
- Save the file

**Example:**
```javascript
window.GEMINI_API_KEY = 'AIzaSyABC123def456GHI789jkl012MNO345pqr';
```

### 3. Test It
- Refresh your browser (Ctrl + Shift + R)
- Open the dashboard chat (💬 icon)
- Type "hello" and send
- Should work! ✅

---

## 🔧 Troubleshooting

### If you get 404 "model not found" error:

Try different models by uncommenting ONE line in `gemini-api-config.js`:

```javascript
// Try these ONE at a time (remove the // at the start):

// Option 1 (recommended):
window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent';

// Option 2:
window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent';

// Option 3:
window.GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
```

After changing, save and hard refresh (Ctrl + Shift + R).

---

## 📁 File Structure

- **`gemini-api-config.js`** ← Paste your API key here
- **`dashboard.html`** ← Loads the config file
- **`dashboard.js`** ← Uses the API for the chatbot

---

## ✅ Benefits of Separate Config File

✅ Easy to find and update your API key  
✅ No need to search through large files  
✅ Can easily switch between different models  
✅ Keeps sensitive data in one place  
✅ Simple to share code without exposing keys  

---

## 🔒 Security Note

⚠️ **For local development only!**

For production, you should:
- Use environment variables
- Implement a backend API
- Never expose API keys in client-side code

---

**Need help? Check the console (F12) for error messages!**
