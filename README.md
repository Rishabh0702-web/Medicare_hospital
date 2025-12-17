# Hospital Appointment Booking System

A modern, responsive web application for managing hospital appointments with AI-powered assistance.

## Features

### 🔐 Authentication
- **User Registration** - Email/password authentication
- **Secure Login** - Firebase Authentication integration
- **Password Reset** - Forgot password functionality
- **Session Persistence** - Stay logged in across sessions
- **Error Handling** - User-friendly error messages

### 📅 Appointment Management
- **Book Appointments** - Select department, doctor, date, and time
- **View Appointments** - See all upcoming appointments
- **Cancel Appointments** - Cancel with confirmation modal
- **Real-time Updates** - Live appointment updates using Firestore
- **Form Validation** - Comprehensive input validation

### 🤖 AI Assistant
- **Medical Chatbot** - Powered by Google Gemini API
- **Department Suggestions** - Get recommendations based on symptoms
- **Doctor Information** - Learn about available doctors
- **Health Queries** - Ask general health questions
- **Appointment Tips** - Receive preparation advice
- **Chat History** - View conversation during session

### 🎨 User Interface
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Modern UI** - Clean medical/healthcare theme
- **Smooth Animations** - Professional transitions and effects
- **Loading States** - Visual feedback for async operations
- **Toast Notifications** - Success/error messages
- **Medical Icons** - FontAwesome icons throughout

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Authentication**: Firebase Authentication
- **Database**: Cloud Firestore
- **AI**: Google Gemini API
- **Icons**: Font Awesome 6.4.0

## Prerequisites

Before you begin, ensure you have:

1. A modern web browser (Chrome, Firefox, Safari, Edge)
2. A Firebase account (free tier works)
3. A Google AI Studio account for Gemini API
4. A local web server (Live Server, Python HTTP server, etc.)

## Setup Instructions

### 1. Firebase Setup

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add Project"
   - Enter project name (e.g., "medicare-hospital")
   - Follow the setup wizard

2. **Enable Authentication**
   - In Firebase Console, go to "Authentication"
   - Click "Get Started"
   - Enable "Email/Password" sign-in method

3. **Create Firestore Database**
   - Go to "Firestore Database"
   - Click "Create Database"
   - Choose "Start in test mode" (for development)
   - Select your preferred location

4. **Get Firebase Configuration**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps" section
   - Click the web icon (</>)
   - Register your app
   - Copy the configuration object

5. **Update firebase-config.js**
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_ACTUAL_API_KEY",
       authDomain: "your-project.firebaseapp.com",
       projectId: "your-project-id",
       storageBucket: "your-project.appspot.com",
       messagingSenderId: "123456789",
       appId: "your-app-id"
   };
   ```

### 2. Gemini API Setup

1. **Get API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Click "Create API Key"
   - Copy the generated key

2. **Update firebase-config.js**
   ```javascript
   window.GEMINI_API_KEY = 'YOUR_ACTUAL_GEMINI_API_KEY';
   ```

### 3. Firestore Security Rules (Production)

For production, update your Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Appointments collection
    match /appointments/{appointmentId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

### 4. Running the Application

#### Option 1: Using VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

#### Option 2: Using Python
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

#### Option 3: Using Node.js
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server

# Open the provided URL in your browser
```

## Project Structure

```
mini project-26/
├── index.html              # Login/Registration page
├── dashboard.html          # Main dashboard
├── styles.css              # All styles
├── firebase-config.js      # Firebase & API configuration
├── auth.js                 # Authentication logic
├── dashboard.js            # Dashboard functionality
└── README.md              # This file
```

## Usage Guide

### For Users

1. **Registration**
   - Open the application
   - Click "Sign Up"
   - Enter your name, email, phone, and password
   - Click "Sign Up"

2. **Login**
   - Enter your email and password
   - Click "Sign In"
   - You'll be redirected to the dashboard

3. **Book Appointment**
   - Select a department from the dropdown
   - Choose a doctor (auto-populated based on department)
   - Pick a date (future dates only)
   - Select a time slot
   - Describe your symptoms/reason
   - Click "Book Appointment"

4. **View Appointments**
   - All upcoming appointments appear on the right side
   - See doctor, date, time, and department details

5. **Cancel Appointment**
   - Click "Cancel Appointment" on any appointment
   - Confirm in the modal dialog

6. **Use AI Assistant**
   - Click the "AI Assistant" button (bottom right)
   - Type your question
   - Press Enter or click send
   - Get instant help with:
     - Choosing the right department
     - Finding doctors
     - Health queries
     - Appointment tips

### For Developers

#### Adding New Departments

Edit `dashboard.js`:

```javascript
const doctors = {
    'New Department': [
        { 
            id: 'dr-new-1', 
            name: 'Dr. Name', 
            specialization: 'Specialty' 
        }
    ]
};
```

Add to department dropdown in `dashboard.html`:
```html
<option value="New Department">New Department</option>
```

#### Customizing AI Behavior

Edit the system prompt in `dashboard.js` > `queryGeminiAPI()` function:

```javascript
const systemPrompt = `Your custom instructions here...`;
```

#### Styling Customization

Modify CSS variables in `styles.css`:

```css
:root {
    --primary-color: #0066cc;      /* Main brand color */
    --secondary-color: #00a86b;     /* Accent color */
    --danger-color: #dc3545;        /* Error/warning */
    /* ... */
}
```

## Security Best Practices

### 🔒 For Production

1. **Never commit API keys** to version control
   - Use environment variables
   - Create a `.gitignore` file:
     ```
     firebase-config.js
     .env
     ```

2. **Update Firestore Rules**
   - Replace test mode with production rules
   - Implement proper user-based access control

3. **Enable Firebase App Check**
   - Protects against abuse
   - Verifies requests come from your app

4. **Input Validation**
   - All inputs are sanitized before sending to AI
   - XSS protection implemented

5. **HTTPS Only**
   - Deploy on HTTPS-enabled hosting
   - Firebase Hosting is recommended

## Troubleshooting

### Common Issues

1. **"Firebase not defined" error**
   - Ensure `firebase-config.js` is loaded before other scripts
   - Check that all Firebase SDK imports are correct

2. **Login fails silently**
   - Check browser console for errors
   - Verify Firebase Authentication is enabled
   - Confirm email/password method is active

3. **AI Assistant not responding**
   - Verify Gemini API key is correct
   - Check browser console for API errors
   - Ensure you have internet connection

4. **Appointments not loading**
   - Check Firestore database exists
   - Verify security rules allow read access
   - Check browser console for errors

5. **CORS errors**
   - Must run on a web server (not file://)
   - Use Live Server or similar tool

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Features Checklist

- ✅ Login/Registration with Firebase Auth
- ✅ Email/Password authentication
- ✅ Forgot Password functionality
- ✅ User profile management
- ✅ Session persistence
- ✅ Responsive design
- ✅ Department selection
- ✅ Doctor selection (auto-populated)
- ✅ Date picker (future dates only)
- ✅ Time slot selection
- ✅ Appointment booking
- ✅ View upcoming appointments
- ✅ Cancel appointments with confirmation
- ✅ Real-time updates
- ✅ AI chatbot integration
- ✅ Toast notifications
- ✅ Loading spinners
- ✅ Form validation
- ✅ Error handling
- ✅ Professional medical theme
- ✅ Smooth animations
- ✅ Mobile responsive

## License

This project is created for educational purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Verify Firebase and API configurations
4. Ensure all dependencies are loaded

## Credits

- **Icons**: Font Awesome
- **Authentication**: Firebase
- **Database**: Cloud Firestore  
- **AI**: Google Gemini
- **Design**: Custom CSS with modern healthcare theme

---

**Built with ❤️ for better healthcare management**
