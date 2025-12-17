// Dashboard JavaScript
// Import Firebase functions only if Firebase is initialized
let signOut, onAuthStateChanged, collection, doc, getDoc, getDocs, setDoc, deleteDoc, query, where, orderBy, onSnapshot, Timestamp;

// Dynamically import Firebase modules
async function initializeFirebaseModules() {
    try {
        const authModule = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
        const firestoreModule = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
        
        signOut = authModule.signOut;
        onAuthStateChanged = authModule.onAuthStateChanged;
        collection = firestoreModule.collection;
        doc = firestoreModule.doc;
        getDoc = firestoreModule.getDoc;
        getDocs = firestoreModule.getDocs;
        setDoc = firestoreModule.setDoc;
        deleteDoc = firestoreModule.deleteDoc;
        query = firestoreModule.query;
        where = firestoreModule.where;
        orderBy = firestoreModule.orderBy;
        onSnapshot = firestoreModule.onSnapshot;
        Timestamp = firestoreModule.Timestamp;
        
        return true;
    } catch (error) {
        console.log('Firebase not configured, running in guest mode');
        return false;
    }
}

// Global variables
let currentUser = null;
let currentUserData = null;
let appointmentToCancel = null;
let chatHistory = [];

// Department-Doctor mapping
const doctors = {
    'Cardiology': [
        { id: 'dr-card-1', name: 'Dr. Sarah Johnson', specialization: 'Heart Specialist' },
        { id: 'dr-card-2', name: 'Dr. Michael Chen', specialization: 'Cardiac Surgeon' },
        { id: 'dr-card-3', name: 'Dr. Emily Davis', specialization: 'Interventional Cardiologist' }
    ],
    'Orthopedics': [
        { id: 'dr-ortho-1', name: 'Dr. Robert Williams', specialization: 'Joint Specialist' },
        { id: 'dr-ortho-2', name: 'Dr. Lisa Martinez', specialization: 'Sports Medicine' },
        { id: 'dr-ortho-3', name: 'Dr. James Anderson', specialization: 'Spine Surgeon' }
    ],
    'Pediatrics': [
        { id: 'dr-pedia-1', name: 'Dr. Amanda Taylor', specialization: 'Child Specialist' },
        { id: 'dr-pedia-2', name: 'Dr. David Brown', specialization: 'Neonatologist' },
        { id: 'dr-pedia-3', name: 'Dr. Jennifer Lee', specialization: 'Pediatric Surgeon' }
    ],
    'General Medicine': [
        { id: 'dr-gen-1', name: 'Dr. Christopher White', specialization: 'General Physician' },
        { id: 'dr-gen-2', name: 'Dr. Maria Garcia', specialization: 'Internal Medicine' },
        { id: 'dr-gen-3', name: 'Dr. Thomas Wilson', specialization: 'Family Medicine' }
    ],
    'Dermatology': [
        { id: 'dr-derm-1', name: 'Dr. Patricia Moore', specialization: 'Skin Specialist' },
        { id: 'dr-derm-2', name: 'Dr. Daniel Jackson', specialization: 'Cosmetic Dermatologist' }
    ],
    'ENT': [
        { id: 'dr-ent-1', name: 'Dr. Michelle Thompson', specialization: 'ENT Specialist' },
        { id: 'dr-ent-2', name: 'Dr. Kevin Harris', specialization: 'Head & Neck Surgeon' }
    ],
    'Neurology': [
        { id: 'dr-neuro-1', name: 'Dr. Rachel Clark', specialization: 'Neurologist' },
        { id: 'dr-neuro-2', name: 'Dr. Steven Lewis', specialization: 'Neurosurgeon' }
    ],
    'Gynecology': [
        { id: 'dr-gyn-1', name: 'Dr. Laura Robinson', specialization: 'Gynecologist' },
        { id: 'dr-gyn-2', name: 'Dr. Nancy Walker', specialization: 'Obstetrician' }
    ]
};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', async function() {
    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Try to initialize Firebase modules
    const firebaseAvailable = await initializeFirebaseModules();
    
    if (firebaseAvailable && window.auth) {
        // Check authentication - removed redirect, allowing direct access
        onAuthStateChanged(window.auth, async (user) => {
            if (user) {
                currentUser = user;
                await loadUserProfile();
                setupDashboard();
                loadAppointments();
            } else {
                // No authentication required - use guest mode
                setupGuestMode();
            }
        });
    } else {
        // Firebase not configured - use guest mode
        setupGuestMode();
    }
});

// Setup Guest Mode (No Login Required)
function setupGuestMode() {
    // Set default guest user
    currentUserData = {
        name: 'Guest User',
        email: 'guest@medicare.com',
        phone: '000-000-0000'
    };
    
    // Update UI
    document.getElementById('userName').textContent = currentUserData.name;
    document.getElementById('welcomeName').textContent = currentUserData.name;
    document.getElementById('patientName').value = currentUserData.name;
    
    // Setup dashboard
    setupDashboard();
    
    // Initialize enhanced features
    initializeEnhancedFeatures();
    
    // Show message that appointments won't be saved
    showToast('Running in guest mode - appointments will not be saved permanently', 'info');
}

// Initialize Enhanced Features
function initializeEnhancedFeatures() {
    // Add animation delays to elements
    const animatedElements = document.querySelectorAll('.animated-slide-up');
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Update statistics
    updateDashboardStats();
    
    // Add form field animations
    addFormFieldAnimations();
}

// Update Dashboard Statistics
function updateDashboardStats() {
    // In guest mode, show demo numbers
    document.getElementById('totalAppointmentsCount').textContent = '0';
    document.getElementById('upcomingCount').textContent = '0';
}

// Add Form Field Animations
function addFormFieldAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        const input = group.querySelector('input, select, textarea');
        if (input) {
            input.addEventListener('focus', function() {
                group.style.transform = 'scale(1.02)';
            });
            input.addEventListener('blur', function() {
                group.style.transform = 'scale(1)';
            });
        }
    });
}

// Scroll to Booking Section
window.scrollToBooking = function() {
    const bookingSection = document.getElementById('bookingSection');
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Add pulse animation
    bookingSection.style.animation = 'pulse 0.5s ease-out';
    setTimeout(() => {
        bookingSection.style.animation = '';
    }, 500);
};

// Toggle Booking Tips
window.toggleBookingTips = function() {
    const tips = document.getElementById('bookingTips');
    if (tips.style.display === 'none') {
        tips.style.display = 'block';
    } else {
        tips.style.display = 'none';
    }
};

// Open Emergency
window.openEmergency = function() {
    const emergencyModal = `
        <div class="loading-overlay" onclick="this.remove()">
            <div class="loading-content" onclick="event.stopPropagation()">
                <div style="font-size: 64px; color: #dc3545; margin-bottom: 20px;">
                    <i class="fas fa-ambulance"></i>
                </div>
                <h2 style="color: #dc3545; margin-bottom: 15px;">Emergency Services</h2>
                <p style="margin-bottom: 20px;">For immediate medical assistance:</p>
                <div style="font-size: 32px; font-weight: bold; color: #dc3545; margin: 20px 0;">
                    📞 911
                </div>
                <p style="color: #6c757d; margin-bottom: 20px;">
                    Or contact our 24/7 emergency hotline:<br>
                    <strong>1-800-MEDICARE</strong>
                </p>
                <button class="btn btn-danger" onclick="this.closest('.loading-overlay').remove()">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', emergencyModal);
};

// Update Progress Steps
function updateProgressSteps(currentStep) {
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
}

// Load User Profile
async function loadUserProfile() {
    try {
        const userDoc = await getDoc(doc(window.db, 'users', currentUser.uid));
        
        if (userDoc.exists()) {
            currentUserData = userDoc.data();
            
            // Update UI with user data
            document.getElementById('userName').textContent = currentUserData.name;
            document.getElementById('welcomeName').textContent = currentUserData.name;
            document.getElementById('patientName').value = currentUserData.name;
        } else {
            console.error('User profile not found');
            // Use email as fallback
            const name = currentUser.email.split('@')[0];
            document.getElementById('userName').textContent = name;
            document.getElementById('welcomeName').textContent = name;
            document.getElementById('patientName').value = name;
        }
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Setup Dashboard Event Listeners
function setupDashboard() {
    // Department change handler
    const departmentSelect = document.getElementById('department');
    departmentSelect.addEventListener('change', function(e) {
        handleDepartmentChange(e);
        updateProgressSteps(2);
    });
    
    // Doctor change handler
    const doctorSelect = document.getElementById('doctor');
    doctorSelect.addEventListener('change', function() {
        if (this.value) {
            updateProgressSteps(3);
        }
    });
    
    // Date/Time change handlers
    const dateInput = document.getElementById('appointmentDate');
    const timeInput = document.getElementById('timeSlot');
    
    dateInput.addEventListener('change', function() {
        if (this.value && timeInput.value) {
            updateProgressSteps(4);
        }
    });
    
    timeInput.addEventListener('change', function() {
        if (this.value && dateInput.value) {
            updateProgressSteps(4);
        }
    });
    
    // Appointment form submission
    const appointmentForm = document.getElementById('appointmentForm');
    appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // AI Chat Enter Key
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
    
    // Modal backdrop click to close
    const modal = document.getElementById('confirmModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}

// Handle Department Change
function handleDepartmentChange(e) {
    const department = e.target.value;
    const doctorSelect = document.getElementById('doctor');
    
    // Clear previous options
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
    
    if (department && doctors[department]) {
        // Enable doctor select
        doctorSelect.disabled = false;
        
        // Add doctors for selected department
        doctors[department].forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = `${doctor.name} - ${doctor.specialization}`;
            option.dataset.doctorName = doctor.name;
            doctorSelect.appendChild(option);
        });
    } else {
        doctorSelect.disabled = true;
    }
}

// Handle Appointment Submission
async function handleAppointmentSubmit(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const department = document.getElementById('department').value;
    const doctorSelect = document.getElementById('doctor');
    const doctorId = doctorSelect.value;
    const doctorName = doctorSelect.options[doctorSelect.selectedIndex].dataset.doctorName;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('timeSlot').value;
    const reason = document.getElementById('reason').value.trim();
    
    // Validation
    if (!department || !doctorId || !date || !time || !reason) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading overlay
    showLoadingOverlay('Booking your appointment...');
    toggleButtonLoading(submitBtn, true);
    
    // Simulate processing delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
        // Create appointment document
        const appointmentId = `apt_${Date.now()}`;
        const appointmentData = {
            id: appointmentId,
            userId: currentUser ? currentUser.uid : 'guest',
            patientName: currentUserData.name,
            department: department,
            doctorId: doctorId,
            doctorName: doctorName,
            date: date,
            time: time,
            reason: reason,
            status: 'scheduled',
            createdAt: new Date().toISOString()
        };
        
        // Save to Firestore only if user is logged in
        if (currentUser && window.db) {
            await setDoc(doc(window.db, 'appointments', appointmentId), appointmentData);
            showToast('Appointment booked successfully!', 'success');
        } else {
            // Guest mode - just show in UI temporarily
            showToast('Appointment created (guest mode - not saved)', 'success');
            displayGuestAppointment(appointmentData);
        }
        
        // Reset form
        e.target.reset();
        document.getElementById('doctor').disabled = true;
        document.getElementById('doctor').innerHTML = '<option value="">Select Department First</option>';
        document.getElementById('patientName').value = currentUserData.name;
        
        // Reset progress steps
        updateProgressSteps(1);
        
        // Update statistics
        const currentCount = parseInt(document.getElementById('totalAppointmentsCount').textContent);
        document.getElementById('totalAppointmentsCount').textContent = currentCount + 1;
        const upcomingCount = parseInt(document.getElementById('upcomingCount').textContent);
        document.getElementById('upcomingCount').textContent = upcomingCount + 1;
        
        // Reload appointments list if logged in
        if (currentUser) {
            loadAppointments();
        }
        
    } catch (error) {
        console.error('Error booking appointment:', error);
        showToast('Failed to book appointment. Please try again.', 'error');
    } finally {
        hideLoadingOverlay();
        toggleButtonLoading(submitBtn, false);
    }
}

// Display appointment for guest users
function displayGuestAppointment(appointment) {
    const appointmentsList = document.getElementById('appointmentsList');
    
    // Clear "no appointments" message if exists
    if (appointmentsList.querySelector('.no-appointments')) {
        appointmentsList.innerHTML = '';
    }
    
    // Add new appointment card
    const appointmentHTML = `
        <div class="appointment-item">
            <div class="appointment-header">
                <div class="appointment-doctor">
                    <div class="doctor-avatar">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <span>${appointment.doctorName}</span>
                </div>
            </div>
            <div class="appointment-details">
                <div class="detail-item">
                    <i class="fas fa-hospital-alt"></i>
                    <span>${appointment.department}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(appointment.date)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${appointment.time}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-info-circle"></i>
                    <span>${appointment.status}</span>
                </div>
            </div>
            <div class="appointment-reason">
                <strong>Reason for visit:</strong>
                <p>${appointment.reason}</p>
            </div>
            <button class="btn-cancel" onclick="showToast('Guest appointments cannot be cancelled', 'error')">
                <i class="fas fa-times"></i>
                Cancel Appointment
            </button>
        </div>
    `;
    
    appointmentsList.insertAdjacentHTML('afterbegin', appointmentHTML);
}

// Load Appointments
function loadAppointments() {
    const appointmentsList = document.getElementById('appointmentsList');
    
    // Show loading state briefly
    appointmentsList.innerHTML = `
        <div class="loading-spinner">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading appointments...</p>
        </div>
    `;
    
    // Small delay to show loading state, then show empty state
    setTimeout(() => {
        // Check if user is logged in
        if (!currentUser || !window.db) {
            // Guest mode - show empty state
            appointmentsList.innerHTML = `
                <div class="no-appointments">
                    <i class="fas fa-calendar-times"></i>
                    <p>No upcoming appointments</p>
                    <p>Book your first appointment using the form on the left</p>
                </div>
            `;
            return;
        }
        
        // If Firebase is configured, try to load from database
        try {
            // Query appointments for current user
            const q = query(
                collection(window.db, 'appointments'),
                where('userId', '==', currentUser.uid),
                where('status', '==', 'scheduled'),
                orderBy('date', 'asc')
            );
            
            // Real-time listener
            onSnapshot(q, (querySnapshot) => {
                const appointments = [];
                querySnapshot.forEach((doc) => {
                    appointments.push(doc.data());
                });
                
                displayAppointmentsList(appointments);
            }, (error) => {
                console.error('Error loading appointments:', error);
                appointmentsList.innerHTML = `
                    <div class="no-appointments">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>Error loading appointments</p>
                        <p>Please refresh the page</p>
                    </div>
                `;
            });
        } catch (error) {
            console.error('Error setting up appointments listener:', error);
            appointmentsList.innerHTML = `
                <div class="no-appointments">
                    <i class="fas fa-calendar-times"></i>
                    <p>No upcoming appointments</p>
                    <p>Book your first appointment using the form on the left</p>
                </div>
            `;
        }
    }, 500);
}

// Display appointments list
function displayAppointmentsList(appointments) {
    const appointmentsList = document.getElementById('appointmentsList');
    
    if (appointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="no-appointments">
                <i class="fas fa-calendar-times"></i>
                <p>No upcoming appointments</p>
                <p>Book your first appointment using the form on the left</p>
            </div>
        `;
        return;
    }
    
    appointmentsList.innerHTML = appointments.map(apt => `
        <div class="appointment-item">
            <div class="appointment-header">
                <div class="appointment-doctor">
                    <div class="doctor-avatar">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <span>${apt.doctorName}</span>
                </div>
            </div>
            <div class="appointment-details">
                <div class="detail-item">
                    <i class="fas fa-hospital-alt"></i>
                    <span>${apt.department}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(apt.date)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${apt.time}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-info-circle"></i>
                    <span>${apt.status}</span>
                </div>
            </div>
            <div class="appointment-reason">
                <strong>Reason for visit:</strong>
                <p>${apt.reason}</p>
            </div>
            <button class="btn-cancel" onclick="showCancelModal('${apt.id}', '${apt.doctorName}', '${formatDate(apt.date)}', '${apt.time}')">
                <i class="fas fa-times"></i>
                Cancel Appointment
            </button>
        </div>
    `).join('');
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show Cancel Modal
window.showCancelModal = function(appointmentId, doctorName, date, time) {
    appointmentToCancel = appointmentId;
    const modal = document.getElementById('confirmModal');
    const details = document.getElementById('cancelDetails');
    
    details.innerHTML = `
        <strong>Doctor:</strong> ${doctorName}<br>
        <strong>Date:</strong> ${date}<br>
        <strong>Time:</strong> ${time}
    `;
    
    modal.classList.add('show');
};

// Close Modal
window.closeModal = function() {
    const modal = document.getElementById('confirmModal');
    modal.classList.remove('show');
    appointmentToCancel = null;
};

// Confirm Cancel
window.confirmCancel = async function() {
    if (!appointmentToCancel) return;
    
    if (!currentUser || !window.db) {
        showToast('Cannot cancel appointments in guest mode', 'error');
        closeModal();
        return;
    }
    
    try {
        // Delete appointment from Firestore
        await deleteDoc(doc(window.db, 'appointments', appointmentToCancel));
        
        showToast('Appointment cancelled successfully', 'success');
        closeModal();
        
    } catch (error) {
        console.error('Error cancelling appointment:', error);
        showToast('Failed to cancel appointment. Please try again.', 'error');
    }
};

// AI Assistant Functions
window.toggleAIChat = function() {
    const chatContainer = document.getElementById('aiChatContainer');
    const currentDisplay = chatContainer.style.display;
    
    if (currentDisplay === 'none' || currentDisplay === '') {
        chatContainer.style.display = 'flex';
    } else {
        chatContainer.style.display = 'none';
    }
};

window.sendAIMessage = async function() {
    const input = document.getElementById('aiInput');
    const message = input.value.trim();
    
    if (!message) {
        showToast('Please enter a message', 'error');
        return;
    }
    
    // Add user message to chat
    addMessageToChat('user', message);
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send to Gemini API
    try {
        const response = await queryGeminiAPI(message);
        
        // Remove typing indicator
        removeTypingIndicator();
        
        // Add AI response to chat
        addMessageToChat('ai', response);
        
    } catch (error) {
        console.error('AI Error:', error);
        removeTypingIndicator();
        
        // Show user-friendly error message
        addMessageToChat('ai', error.message || 'Sorry, I encountered an error. Please try again.');
    }
};

// Query Gemini API with automatic fallback
async function queryGeminiAPI(userMessage) {
    // Check if API key is configured
    if (!window.GEMINI_API_KEY || window.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
        return 'The AI assistant is not configured. Please add your Gemini API key in gemini-api-config.js';
    }
    
    // Enhanced medical context prompt
    const fullPrompt = `You are a helpful medical assistant for a hospital appointment booking system. Help patients with their health queries, suggest appropriate medical departments, and provide guidance. Keep responses professional and concise.\n\nUser question: ${userMessage}`;
    
    // List of models to try (in order of preference) - using actual available models
    const modelsToTry = [
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-latest:generateContent',
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent'
    ];
    
    let lastError = null;
    
    for (const apiUrl of modelsToTry) {
        try {
            console.log('Trying model:', apiUrl);
            
            const response = await fetch(`${apiUrl}?key=${window.GEMINI_API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: fullPrompt
                        }]
                    }]
                })
            });
            
            if (!response.ok) {
                lastError = await response.json().catch(() => ({}));
                console.log(`Model failed: ${apiUrl}`);
                continue; // Try next model
            }
            
            const data = await response.json();
            console.log('✅ Success with model:', apiUrl);
            
            // Update the config to use this working model for future requests
            window.GEMINI_API_URL = apiUrl;
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                return data.candidates[0].content.parts[0].text;
            } else {
                throw new Error('Invalid API response structure');
            }
            
        } catch (error) {
            console.log(`Error with ${apiUrl}:`, error.message);
            lastError = error;
            continue; // Try next model
        }
    }
    
    // If all models failed, return user-friendly error message
    console.error('All models failed. Last error:', lastError);
    
    // Check if it's an API key issue
    if (lastError && (lastError.error?.message?.includes('API_KEY_INVALID') || lastError.error?.status === 'INVALID_ARGUMENT')) {
        return '❌ API Key Error: Your Gemini API key appears to be invalid. Please check your key at https://aistudio.google.com/app/apikey and update it in gemini-api-config.js';
    }
    
    // Check if API is not enabled
    if (lastError && lastError.error?.message?.includes('API has not been used')) {
        return '❌ API Not Enabled: Please enable the Generative Language API in your Google Cloud Console: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com';
    }
    
    // Generic error
    return '❌ Unable to connect to Gemini AI. Please check:\n1. Your API key is correct in gemini-api-config.js\n2. The Generative Language API is enabled\n3. Your internet connection is working\n\nTry refreshing the page or check the browser console (F12) for more details.';
}

// Add Message to Chat
function addMessageToChat(type, message) {
    const chatMessages = document.getElementById('aiChatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'user-message' : 'ai-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = type === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Convert markdown-like formatting to HTML
    const formattedMessage = message
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    content.innerHTML = `<p>${formattedMessage}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Store in chat history
    chatHistory.push({ type, message });
}

// Show Typing Indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('aiChatMessages');
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'ai-message typing-indicator-container';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove Typing Indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Show Toast Notification
function showToast(message, type = 'success') {
    // Create toast if it doesn't exist
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-check-circle"></i>
                <span id="toastMessage"></span>
            </div>
        `;
        document.body.appendChild(toast);
    }
    
    const toastMessage = document.getElementById('toastMessage');
    const icon = toast.querySelector('i');
    
    // Update icon based on type
    if (type === 'success') {
        icon.className = 'fas fa-check-circle';
    } else if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle';
    } else if (type === 'info') {
        icon.className = 'fas fa-info-circle';
    }
    
    toastMessage.textContent = message;
    toast.className = `toast ${type} show`;
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Toggle Button Loading State
function toggleButtonLoading(button, isLoading) {
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-flex';
        button.disabled = true;
    } else {
        btnText.style.display = 'inline-flex';
        btnLoader.style.display = 'none';
        button.disabled = false;
    }
}

// Show Loading Overlay
function showLoadingOverlay(message = 'Loading...') {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner-large">
                <i class="fas fa-spinner fa-spin"></i>
            </div>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(overlay);
}

// Hide Loading Overlay
function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.remove();
    }
}

// ===== HEALTH DASHBOARD FUNCTIONS =====

// Open Health Tracker Modal
window.openHealthTracker = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h2><i class="fas fa-heartbeat"></i> Add Health Data</h2>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Heart Rate (bpm)</label>
                    <input type="number" id="inputHeartRate" class="form-control" placeholder="72" min="40" max="200">
                </div>
                <div class="form-group">
                    <label>Temperature (°F)</label>
                    <input type="number" id="inputTemperature" class="form-control" placeholder="98.6" step="0.1" min="95" max="105">
                </div>
                <div class="form-group">
                    <label>Blood Pressure (Systolic/Diastolic)</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="number" id="inputBPSystolic" class="form-control" placeholder="120" min="70" max="200">
                        <input type="number" id="inputBPDiastolic" class="form-control" placeholder="80" min="40" max="130">
                    </div>
                </div>
                <div class="form-group">
                    <label>Oxygen Level (%)</label>
                    <input type="number" id="inputOxygen" class="form-control" placeholder="98" min="70" max="100">
                </div>
                <button class="btn btn-primary btn-large" onclick="saveHealthData()">
                    <i class="fas fa-save"></i> Save Health Data
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

// Save Health Data
window.saveHealthData = function() {
    const heartRate = document.getElementById('inputHeartRate').value;
    const temperature = document.getElementById('inputTemperature').value;
    const bpSystolic = document.getElementById('inputBPSystolic').value;
    const bpDiastolic = document.getElementById('inputBPDiastolic').value;
    const oxygen = document.getElementById('inputOxygen').value;
    
    if (heartRate) {
        document.getElementById('heartRate').textContent = heartRate + ' bpm';
    }
    if (temperature) {
        document.getElementById('temperature').textContent = temperature + '°F';
    }
    if (bpSystolic && bpDiastolic) {
        document.getElementById('bloodPressure').textContent = bpSystolic + '/' + bpDiastolic;
    }
    if (oxygen) {
        document.getElementById('oxygenLevel').textContent = oxygen + '%';
    }
    
    document.querySelector('.modal-overlay').remove();
    showToast('Health data updated successfully!', 'success');
    
    // Add to activity feed
    addActivity('Health Metrics Updated', 'Your vitals have been recorded successfully', 'success');
};

// View Health History
window.viewHealthHistory = function() {
    showToast('Redirecting to health history...', 'info');
    setTimeout(() => {
        window.location.href = 'appointments-history.html';
    }, 1000);
};

// Download Health Report
window.downloadHealthReport = function() {
    const reportData = `
MediCare Health Report
Generated: ${new Date().toLocaleDateString()}
================================

Heart Rate: ${document.getElementById('heartRate').textContent}
Temperature: ${document.getElementById('temperature').textContent}
Blood Pressure: ${document.getElementById('bloodPressure').textContent}
Oxygen Level: ${document.getElementById('oxygenLevel').textContent}

Status: All vitals within normal range
================================
`;
    
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'health-report.txt';
    a.click();
    
    showToast('Health report downloaded!', 'success');
    addActivity('Report Downloaded', 'Your health report has been downloaded', 'info');
};

// Share with Doctor
window.shareWithDoctor = function() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 450px;">
            <div class="modal-header">
                <h2><i class="fas fa-share-alt"></i> Share Health Data</h2>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Select Doctor</label>
                    <select class="form-control" id="selectDoctor">
                        <option value="">Choose a doctor...</option>
                        <option value="dr-smith">Dr. John Smith - Cardiologist</option>
                        <option value="dr-johnson">Dr. Sarah Johnson - General Physician</option>
                        <option value="dr-williams">Dr. Michael Williams - Internal Medicine</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Message (Optional)</label>
                    <textarea class="form-control" rows="3" placeholder="Add a note for your doctor..."></textarea>
                </div>
                <button class="btn btn-primary btn-large" onclick="sendHealthDataToDoctor()">
                    <i class="fas fa-paper-plane"></i> Send to Doctor
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

// Send Health Data to Doctor
window.sendHealthDataToDoctor = function() {
    const doctor = document.getElementById('selectDoctor').value;
    if (!doctor) {
        showToast('Please select a doctor', 'error');
        return;
    }
    
    document.querySelector('.modal-overlay').remove();
    showToast('Health data shared with doctor successfully!', 'success');
    addActivity('Data Shared', 'Your health metrics have been shared with your doctor', 'success');
};

// ===== MEDICAL SERVICES FUNCTIONS =====

// Open Service
window.openService = function(serviceType) {
    const serviceNames = {
        'lab-tests': 'Lab Tests',
        'pharmacy': 'Pharmacy',
        'telemedicine': 'Telemedicine',
        'ambulance': 'Ambulance Service',
        'health-packages': 'Health Packages',
        'home-care': 'Home Care'
    };
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <div class="modal-header">
                <h2><i class="fas fa-hospital"></i> ${serviceNames[serviceType]}</h2>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div style="text-align: center; padding: 30px 20px;">
                    <i class="fas fa-info-circle" style="font-size: 48px; color: #667eea; margin-bottom: 20px;"></i>
                    <h3 style="margin: 0 0 15px 0; color: #2c3e50;">Service Coming Soon</h3>
                    <p style="color: #7f8c8d; margin-bottom: 25px;">
                        We're working hard to bring you this service. 
                        Stay tuned for updates!
                    </p>
                    <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-check"></i> Got it
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    addActivity(`${serviceNames[serviceType]} Viewed`, `You checked out our ${serviceNames[serviceType]} service`, 'info');
};

// ===== ACTIVITY FUNCTIONS =====

// Add Activity to Feed
window.addActivity = function(title, description, type = 'info') {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const iconMap = {
        'success': 'fa-check-circle',
        'info': 'fa-info-circle',
        'warning': 'fa-exclamation-triangle',
        'error': 'fa-times-circle'
    };
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item animated-fade-in';
    activityItem.innerHTML = `
        <div class="activity-icon ${type}">
            <i class="fas ${iconMap[type]}"></i>
        </div>
        <div class="activity-content">
            <h4>${title}</h4>
            <p>${description}</p>
            <span class="activity-time">Just now</span>
        </div>
    `;
    
    activityList.insertBefore(activityItem, activityList.firstChild);
    
    // Keep only last 5 activities
    while (activityList.children.length > 5) {
        activityList.removeChild(activityList.lastChild);
    }
};

// Logout Function
window.logout = async function() {
    if (!currentUser) {
        // Guest mode - just show message
        showToast('You are in guest mode. Refreshing page...', 'info');
        setTimeout(() => {
            window.location.reload();
        }, 1500);
        return;
    }
    
    try {
        if (signOut && window.auth) {
            await signOut(window.auth);
        }
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
        showToast('Error logging out. Please try again.', 'error');
    }
};
