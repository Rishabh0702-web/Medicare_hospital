// Firebase Configuration
// IMPORTANT: Replace these values with your actual Firebase project credentials
// Get these from: Firebase Console > Project Settings > General > Your apps > SDK setup and configuration

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Your Firebase configuration object
const firebaseConfig = {
  apiKey: "AIzaSyBFcm24OvncwmwwtD73hh4y5Q5I4gCnmlY",
  authDomain: "medicare-hospital-45945.firebaseapp.com",
  projectId: "medicare-hospital-45945",
  storageBucket: "medicare-hospital-45945.firebasestorage.app",
  messagingSenderId: "418206429764",
  appId: "1:418206429764:web:188522451489483b998211",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export for use in other files (both ES6 and window object for compatibility)
export { auth, db };
window.auth = auth;
window.db = db;

// Note: Gemini API configuration has been moved to gemini-api-config.js

console.log('Firebase initialized successfully');
