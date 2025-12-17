// Auth Guard - Protects pages that require authentication
console.log('Auth guard loading...');

let auth, onAuthStateChanged, signOut;

(async () => {
    try {
        const firebaseModule = await import('./firebase-config.js');
        auth = firebaseModule.auth;
        
        const authModule = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
        onAuthStateChanged = authModule.onAuthStateChanged;
        signOut = authModule.signOut;
        
        console.log('Firebase auth loaded in guard');
    } catch (error) {
        console.warn('Firebase not configured in auth guard');
    }
})();

// Pages that don't require authentication
const publicPages = ['login.html', 'index.html', 'test.html', 'status.html', 'guest-test.html'];

// Get current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Check if current page is public
const isPublicPage = publicPages.some(page => currentPage.includes(page));

console.log('Current page:', currentPage, 'Is public:', isPublicPage);

// Only check auth on protected pages
if (!isPublicPage) {
    // Show loading state while checking auth
    const loadingOverlay = document.createElement('div');
    loadingOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        flex-direction: column;
        gap: 20px;
    `;
    loadingOverlay.innerHTML = `
        <i class="fas fa-spinner fa-spin" style="font-size: 48px; color: #667eea;"></i>
        <p style="color: #2c3e50; font-size: 16px;">Checking authentication...</p>
    `;
    document.body.appendChild(loadingOverlay);

    // Check for guest mode first
    const isGuestMode = localStorage.getItem('guestMode') === 'true';
    const guestUser = localStorage.getItem('guestUser');

    // Function to handle authenticated access
    function handleAuthenticatedAccess(isGuest = false) {
        console.log(isGuest ? '✅ Guest mode active - allowing access' : '✅ Firebase authenticated - allowing access');
        
        // Remove loading overlay
        if (loadingOverlay && loadingOverlay.parentNode) {
            loadingOverlay.remove();
        }

        // Parse guest user data if in guest mode
        if (!isGuest) return;
        const guest = JSON.parse(guestUser);
        console.log('Guest user:', guest);
        
        // Update UI with guest info if elements exist
        const userEmailElements = document.querySelectorAll('.user-email');
        const userNameElements = document.querySelectorAll('.user-name');
        
        userEmailElements.forEach(el => el.textContent = guest.email);
        userNameElements.forEach(el => el.textContent = guest.name);

        // Add guest badge if not already present
        const profileSection = document.querySelector('.profile-info');
        if (profileSection && !document.querySelector('.guest-badge')) {
            const guestBadge = document.createElement('span');
            guestBadge.className = 'guest-badge';
            guestBadge.innerHTML = '<i class="fas fa-user-shield"></i> Guest Mode';
            guestBadge.style.cssText = `
                display: inline-block;
                background: #f0ad4e;
                color: white;
                padding: 4px 12px;
                border-radius: 15px;
                font-size: 12px;
                font-weight: 600;
                margin-left: 10px;
            `;
            profileSection.appendChild(guestBadge);
        }
    }

    if (isGuestMode && guestUser) {
        handleAuthenticatedAccess(true);
    } else {
        // Wait for Firebase to load, then check authentication
        let checkAttempts = 0;
        const maxAttempts = 50; // 5 seconds max wait
        
        const checkAuth = setInterval(() => {
            checkAttempts++;
            
            if (auth && onAuthStateChanged) {
                // Firebase loaded - check auth state
                clearInterval(checkAuth);
                onAuthStateChanged(auth, (user) => {
                    if (user) {
                        // User is authenticated with Firebase
                        handleAuthenticatedAccess(false);
                    } else {
                        // Not authenticated - redirect to login
                        console.log('❌ Not authenticated, redirecting to login...');
                        
                        // Remove loading overlay
                        if (loadingOverlay && loadingOverlay.parentNode) {
                            loadingOverlay.remove();
                        }
                        
                        // Redirect to login page
                        window.location.href = 'login.html';
                    }
                });
            } else if (checkAttempts >= maxAttempts) {
                // Timeout - assume not authenticated
                clearInterval(checkAuth);
                console.log('❌ Firebase timeout, redirecting to login...');
                
                // Remove loading overlay
                if (loadingOverlay && loadingOverlay.parentNode) {
                    loadingOverlay.remove();
                }
                
                // Redirect to login page
                window.location.href = 'login.html';
            }
        }, 100); // Check every 100ms
    }
} else {
    // Public page - no auth check needed
    console.log('Public page - no authentication required');
}

// Global logout function
window.logout = async function() {
    console.log('Logout clicked');
    
    // Show loading message
    const loadingMsg = document.createElement('div');
    loadingMsg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        text-align: center;
    `;
    loadingMsg.innerHTML = `
        <i class="fas fa-spinner fa-spin" style="font-size: 40px; color: #667eea; margin-bottom: 15px;"></i>
        <p style="color: #2c3e50; font-size: 18px; margin: 0;">Logging out...</p>
    `;
    document.body.appendChild(loadingMsg);
    
    // Check if in guest mode
    const isGuestMode = localStorage.getItem('guestMode') === 'true';
    
    if (isGuestMode) {
        // Clear guest mode data
        localStorage.removeItem('guestMode');
        localStorage.removeItem('guestUser');
        console.log('Guest mode ended');
    } else if (auth && signOut) {
        // Sign out from Firebase
        try {
            await signOut(auth);
            console.log('Firebase sign out successful');
        } catch (error) {
            console.error('Sign out error:', error);
        }
    }
    
    // Small delay to show the message
    setTimeout(() => {
        // Redirect to login
        window.location.href = 'login.html';
    }, 500);
};
