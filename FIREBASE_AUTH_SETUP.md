# 🔐 Firebase Authentication Setup Guide

## Quick Start

Your login system is ready! Follow these steps to configure Firebase:

### Step 1: Get Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Click on **"Project Settings"** (gear icon)
4. Scroll to **"Your apps"** section
5. Click **"Web"** (</> icon) to add a web app
6. Copy the `firebaseConfig` object

### Step 2: Configure Authentication

1. In Firebase Console, go to **"Authentication"**
2. Click **"Get Started"**
3. Enable **"Email/Password"** sign-in method
4. Enable **"Google"** sign-in method (optional)

### Step 3: Setup Firestore Database

1. In Firebase Console, go to **"Firestore Database"**
2. Click **"Create Database"**
3. Choose **"Start in test mode"** (for development)
4. Select your preferred region
5. Click **"Enable"**

### Step 4: Add Your Credentials

Open `firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",           // Your actual API key
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Step 5: Test Your Login

1. Start the server: `.\run-server.bat`
2. Open browser: `http://localhost:8080`
3. You'll be redirected to login page
4. Create a new account or login

## 🎯 Features Included

### Login Page (`login.html`)
- ✅ Email/Password authentication
- ✅ Google Sign-In
- ✅ User registration
- ✅ Password reset
- ✅ Password visibility toggle
- ✅ Guest mode option
- ✅ Responsive design
- ✅ Error handling

### Security Features
- ✅ Protected routes (auth-guard.js)
- ✅ Auto-redirect if not logged in
- ✅ Session management
- ✅ Secure Firebase connection

### User Experience
- ✅ Beautiful UI with animations
- ✅ Loading states
- ✅ Success/error messages
- ✅ Form validation
- ✅ Mobile-friendly

## 📁 Files Created

1. **login.html** - Beautiful login/signup page
2. **login.js** - Authentication logic
3. **auth-guard.js** - Route protection
4. **firebase-config.js** - Updated with exports

## 🔒 Security Best Practices

### Firestore Security Rules (Development)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /appointments/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Production Rules
Before deploying, update to stricter rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /appointments/{appointmentId} {
      allow read, write: if request.auth != null && 
        resource.data.patientId == request.auth.uid;
    }
  }
}
```

## 🚀 Usage

### Creating an Account
```javascript
// Users can signup with:
- Full Name
- Email
- Password (min 6 characters)
- Or use Google Sign-In
```

### Logging In
```javascript
// Users can login with:
- Email + Password
- Google Account
- Guest mode (no authentication)
```

### Password Reset
```javascript
// Users can reset password by:
1. Clicking "Forgot Password?" on login page
2. Entering their email
3. Checking email for reset link
```

## 🎨 Customization

### Change Colors
Edit the gradients in `login.html`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Disable Guest Mode
Remove this section from `login.html`:
```html
<div class="guest-mode">
    <a href="dashboard.html">Continue as Guest →</a>
</div>
```

### Add More Social Providers
In `login.js`, add Facebook/Twitter:
```javascript
import { FacebookAuthProvider, TwitterAuthProvider } from 'firebase/auth';
// Implement similar to Google login
```

## 📊 User Data Structure

When a user signs up, their data is stored in Firestore:
```javascript
{
  users: {
    [userId]: {
      name: "John Doe",
      email: "john@example.com",
      createdAt: Timestamp,
      role: "patient",
      profileComplete: false,
      provider: "email" or "google"
    }
  }
}
```

## 🐛 Troubleshooting

### "Firebase not initialized"
- Make sure you've added your credentials to `firebase-config.js`

### "Auth domain not authorized"
- Add your domain to Firebase Console → Authentication → Settings → Authorized domains

### "Google Sign-In not working"
- Enable Google provider in Firebase Console → Authentication → Sign-in method

### "Popup blocked"
- Allow popups for localhost in browser settings

## 📞 Support

If you encounter issues:
1. Check browser console (F12) for errors
2. Verify Firebase credentials are correct
3. Ensure all Firebase services are enabled
4. Check that database rules allow your operations

## 🎉 You're All Set!

Your authentication system is ready. Just add your Firebase credentials and start using it!

Access your login page at: **http://localhost:8080/login.html**
