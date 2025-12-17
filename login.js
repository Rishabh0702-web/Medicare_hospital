// Initialize Firebase and auth functions
let auth, db;
let signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    GoogleAuthProvider,
    sendPasswordResetEmail,
    updateProfile;
let doc, setDoc, getDoc, serverTimestamp;

async function tryUpsertUserProfile(user) {
    try {
        if (!db || !doc || !getDoc || !setDoc || !serverTimestamp) return;

        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists()) return;

        await setDoc(userRef, {
            name: user.displayName || 'User',
            email: user.email || '',
            photoURL: user.photoURL || '',
            createdAt: serverTimestamp(),
            role: 'patient',
            profileComplete: false,
            provider: 'google'
        });
    } catch (firestoreError) {
        // Firestore rules/permissions shouldn't prevent login.
        console.warn('Firestore profile save skipped:', firestoreError);
    }
}

function getHostForFirebaseAuth() {
    try {
        return window.location.hostname || 'localhost';
    } catch {
        return 'localhost';
    }
}

(async () => {
    try {
        // Import Firebase config
        const firebaseModule = await import('./firebase-config.js');
        auth = firebaseModule.auth;
        db = firebaseModule.db;
        
        // Import Firebase Auth functions
        const authModule = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
        signInWithEmailAndPassword = authModule.signInWithEmailAndPassword;
        createUserWithEmailAndPassword = authModule.createUserWithEmailAndPassword;
        signInWithPopup = authModule.signInWithPopup;
        signInWithRedirect = authModule.signInWithRedirect;
        getRedirectResult = authModule.getRedirectResult;
        GoogleAuthProvider = authModule.GoogleAuthProvider;
        sendPasswordResetEmail = authModule.sendPasswordResetEmail;
        updateProfile = authModule.updateProfile;
        
        // Import Firestore functions
        const firestoreModule = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
        doc = firestoreModule.doc;
        setDoc = firestoreModule.setDoc;
        getDoc = firestoreModule.getDoc;
        serverTimestamp = firestoreModule.serverTimestamp;
        
        console.log('Firebase initialized successfully');

        // Complete redirect-based sign-in (fallback for popup-blocked/unsupported environments)
        if (auth && getRedirectResult) {
            try {
                const redirectResult = await getRedirectResult(auth);
                if (redirectResult && redirectResult.user) {
                    await tryUpsertUserProfile(redirectResult.user);
                    window.location.href = 'dashboard.html';
                }
            } catch (redirectError) {
                // Ignore unless user is actively trying to sign in
                console.warn('Redirect result check error:', redirectError);
            }
        }
        
    } catch (error) {
        console.warn('Firebase not configured:', error);
    }
})();

// Switch between Login and Signup tabs
window.switchTab = function(tab) {
    const loginTab = document.querySelector('.auth-tab:first-child');
    const signupTab = document.querySelector('.auth-tab:last-child');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    }

    // Clear messages
    hideMessages();
};

// Toggle password visibility
window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
};

// Show/Hide messages
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    successDiv.textContent = message;
    successDiv.style.display = 'block';
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 3000);
}

function hideMessages() {
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('successMessage').style.display = 'none';
}

function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    if (show) {
        spinner.style.display = 'block';
        loginBtn.disabled = true;
        signupBtn.disabled = true;
    } else {
        spinner.style.display = 'none';
        loginBtn.disabled = false;
        signupBtn.disabled = false;
    }
}

// Handle Login
window.handleLogin = async function(event) {
    event.preventDefault();
    hideMessages();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
        showError('Please fill in all fields');
        return;
    }

    if (!auth || !signInWithEmailAndPassword) {
        showError('Firebase is loading, please wait...');
        return;
    }

    showLoading(true);

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('Login successful:', userCredential.user);
        showSuccess('Login successful! Redirecting...');
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        console.error('Login error:', error);
        let errorMessage = 'Login failed. Please try again.';

        switch (error.code) {
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address';
                break;
            case 'auth/user-disabled':
                errorMessage = 'This account has been disabled';
                break;
            case 'auth/user-not-found':
                errorMessage = 'No account found with this email';
                break;
            case 'auth/wrong-password':
                errorMessage = 'Incorrect password';
                break;
            case 'auth/invalid-credential':
                errorMessage = 'Invalid email or password';
                break;
            case 'auth/too-many-requests':
                errorMessage = 'Too many failed attempts. Please try again later';
                break;
        }

        showError(errorMessage);
    } finally {
        showLoading(false);
    }
};

// Handle Signup
window.handleSignup = async function(event) {
    event.preventDefault();
    hideMessages();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showError('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    if (password.length < 6) {
        showError('Password must be at least 6 characters');
        return;
    }

    if (!auth || !createUserWithEmailAndPassword) {
        showError('Firebase is loading, please wait...');
        return;
    }

    showLoading(true);

    try {
        // Create user account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update user profile with name
        await updateProfile(user, {
            displayName: name
        });

        // Create user document in Firestore
        await setDoc(doc(db, 'users', user.uid), {
            name: name,
            email: email,
            createdAt: serverTimestamp(),
            role: 'patient',
            profileComplete: false
        });

        console.log('Signup successful:', user);
        showSuccess('Account created successfully! Redirecting...');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } catch (error) {
        console.error('Signup error:', error);
        let errorMessage = 'Signup failed. Please try again.';

        switch (error.code) {
            case 'auth/email-already-in-use':
                errorMessage = 'An account with this email already exists';
                break;
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = 'Email/password accounts are not enabled';
                break;
            case 'auth/weak-password':
                errorMessage = 'Password is too weak. Use at least 6 characters';
                break;
        }

        showError(errorMessage);
    } finally {
        showLoading(false);
    }
};

// Handle Google Login
window.handleGoogleLogin = async function() {
    hideMessages();
    
    if (!auth || !signInWithPopup || !GoogleAuthProvider) {
        showError('Firebase is loading, please wait a moment and try again...');
        return;
    }

    // Note: Firestore is optional for Google login success.
    // If Firestore is not ready or writes fail due to rules, we'll still let the user proceed.
    
    showLoading(true);

    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
        prompt: 'select_account'
    });

    try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        await tryUpsertUserProfile(user);

        console.log('Google login successful:', user);
        showSuccess('Login successful! Redirecting to dashboard...');

        window.location.href = 'dashboard.html';
    } catch (error) {
        console.error('=== GOOGLE LOGIN ERROR ===');
        console.error('Full error:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        console.error('========================');
        
        let errorMessage = `Google login failed: ${error.code || error.message}`;
        let fixInstructions = '';

        switch (error.code) {
            case 'auth/popup-closed-by-user':
                errorMessage = '❌ Login cancelled - You closed the popup window';
                break;
            case 'auth/popup-blocked':
                errorMessage = '❌ Popup blocked by your browser';
                fixInstructions = 'I will switch to redirect login now. If it does not continue, allow popups for this site.';
                if (signInWithRedirect) {
                    try {
                        await signInWithRedirect(auth, provider);
                        return; // redirect will navigate away
                    } catch (redirectStartError) {
                        console.error('Failed to start redirect login:', redirectStartError);
                    }
                }
                break;
            case 'auth/operation-not-supported-in-this-environment':
                errorMessage = '❌ Popup sign-in is not supported in this browser/environment';
                fixInstructions = 'Switching to redirect-based Google sign-in now.';
                if (signInWithRedirect) {
                    try {
                        await signInWithRedirect(auth, provider);
                        return;
                    } catch (redirectStartError) {
                        console.error('Failed to start redirect login:', redirectStartError);
                    }
                }
                break;
            case 'auth/cancelled-popup-request':
                errorMessage = '❌ Login cancelled - Another login attempt is in progress';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = '⚠️ Google Sign-In is NOT enabled in Firebase';
                fixInstructions = 'Go to Firebase Console → Authentication → Sign-in method → Enable Google provider';
                break;
            case 'auth/unauthorized-domain':
                errorMessage = '⚠️ This domain is NOT authorized in Firebase';
                fixInstructions = `Add "${getHostForFirebaseAuth()}" to Firebase Console → Authentication → Settings → Authorized domains`;
                break;
            case 'auth/invalid-api-key':
                errorMessage = '⚠️ Invalid Firebase API key';
                fixInstructions = 'Check your firebase-config.js file';
                break;
            case 'auth/configuration-not-found':
                errorMessage = '⚠️ Google Sign-In not configured';
                fixInstructions = 'Enable Google provider in Firebase Console';
                break;
            case 'auth/account-exists-with-different-credential':
                errorMessage = '❌ This email is already registered with a different sign-in method';
                fixInstructions = 'Try signing in with email/password instead';
                break;
            case 'auth/network-request-failed':
                errorMessage = '❌ Network error - Check your internet connection';
                break;
            // Firestore-style codes sometimes bubble up in mixed environments
            case 'permission-denied':
                errorMessage = '✅ Google sign-in worked, but Firestore blocked saving profile (permission denied). Update Firestore rules or disable profile save.';
                break;
            case 'unavailable':
                errorMessage = '❌ Firestore is temporarily unavailable. Try again in a moment.';
                break;
        }

        const fullMessage = fixInstructions ? `${errorMessage}\n\n${fixInstructions}` : errorMessage;
        
        // Show error in UI
        showError(fullMessage);
        
        // Also show alert for critical issues
        if (error.code === 'auth/unauthorized-domain' || error.code === 'auth/operation-not-allowed') {
            setTimeout(() => {
                alert(fullMessage);
            }, 500);
        }
    } finally {
        showLoading(false);
    }
};

// Show forgot password prompt
window.showForgotPassword = async function() {
    const email = document.getElementById('loginEmail').value.trim();

    if (!email) {
        showError('Please enter your email address first');
        return;
    }

    const confirmed = confirm(`Send password reset email to ${email}?`);

    if (!confirmed) return;

    showLoading(true);

    try {
        await sendPasswordResetEmail(auth, email);
        showSuccess('Password reset email sent! Check your inbox.');
    } catch (error) {
        console.error('Password reset error:', error);
        let errorMessage = 'Failed to send reset email';

        switch (error.code) {
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address';
                break;
            case 'auth/user-not-found':
                errorMessage = 'No account found with this email';
                break;
        }

        showError(errorMessage);
    } finally {
        showLoading(false);
    }
};

// Handle Guest Login - No authentication required
window.handleGuestLogin = function() {
    hideMessages();
    showLoading(true);

    try {
        // Store guest mode in localStorage
        localStorage.setItem('guestMode', 'true');
        localStorage.setItem('guestUser', JSON.stringify({
            name: 'Guest User',
            email: 'guest@medicare.com',
            isGuest: true,
            loginTime: new Date().toISOString()
        }));

        console.log('Guest mode activated');
        showSuccess('Welcome, Guest! Redirecting...');

        // Redirect to dashboard after short delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        console.error('Guest login error:', error);
        showError('Failed to enter guest mode. Please try again.');
    } finally {
        setTimeout(() => {
            showLoading(false);
        }, 1000);
    }
};

// Attach form event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    console.log('Login form handlers attached');
});
