# Configuration Template

This file shows you how to set up your Firebase and Gemini API configurations.

## Step 1: Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Go to Project Settings > General > Your apps
4. Click on the Web icon (</>)
5. Copy the configuration values

## Step 2: Update firebase-config.js

Replace the placeholder values in `firebase-config.js` with your actual Firebase configuration:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456"
};
```

## Step 3: Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the generated key
4. Update in `firebase-config.js`:

```javascript
window.GEMINI_API_KEY = 'AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX';
```

## Step 4: Enable Firebase Services

### Enable Authentication:
1. In Firebase Console, go to "Authentication"
2. Click "Get Started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password"

### Create Firestore Database:
1. Go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select closest region
5. Click "Enable"

### Set Firestore Security Rules (For Production):

Go to Firestore > Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only manage their own appointments
    match /appointments/{appointmentId} {
      allow create: if request.auth != null;
      allow read, update, delete: if request.auth != null && 
                                    request.auth.uid == resource.data.userId;
    }
  }
}
```

## Security Notes

⚠️ **IMPORTANT**: Never commit your actual API keys to version control!

- Keep `firebase-config.js` with actual keys private
- Use environment variables for production
- Consider using Firebase App Check for additional security
- Update Firestore rules before going to production

## Testing Locally

1. Make sure you've updated both Firebase config and Gemini API key
2. Run a local web server (don't open files directly with file://)
3. Test registration, login, and appointment booking
4. Test AI assistant functionality

## Deployment Checklist

- [ ] Firebase Authentication enabled
- [ ] Firestore database created
- [ ] Security rules updated for production
- [ ] All API keys configured
- [ ] App tested locally
- [ ] HTTPS hosting configured
- [ ] Firebase App Check enabled (recommended)

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Gemini API Documentation](https://ai.google.dev/docs)
