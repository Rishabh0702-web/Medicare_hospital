// Profile Page JavaScript

// Store original values for canceling edits
let originalValues = {
    personal: {},
    medical: {},
    emergency: {},
    insurance: {}
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    setupNotificationListeners();
    storeOriginalValues();
});

// Store original form values
function storeOriginalValues() {
    // Personal info
    originalValues.personal = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        address: document.getElementById('address').value
    };
    
    // Medical info
    originalValues.medical = {
        bloodGroup: document.getElementById('bloodGroup').value,
        weight: document.getElementById('weight').value,
        height: document.getElementById('height').value,
        allergies: document.getElementById('allergies').value,
        medications: document.getElementById('medications').value,
        conditions: document.getElementById('conditions').value
    };
    
    // Emergency contact
    originalValues.emergency = {
        emergencyName: document.getElementById('emergencyName').value,
        emergencyPhone: document.getElementById('emergencyPhone').value,
        emergencyRelation: document.getElementById('emergencyRelation').value
    };
    
    // Insurance
    originalValues.insurance = {
        insuranceProvider: document.getElementById('insuranceProvider').value,
        policyNumber: document.getElementById('policyNumber').value,
        insuranceExpiry: document.getElementById('insuranceExpiry').value
    };
}

// Setup notification listeners
function setupNotificationListeners() {
    document.getElementById('emailNotifications').addEventListener('change', function() {
        const status = this.checked ? 'enabled' : 'disabled';
        showToast(`Email notifications ${status}`, 'success');
    });
    
    document.getElementById('smsNotifications').addEventListener('change', function() {
        const status = this.checked ? 'enabled' : 'disabled';
        showToast(`SMS notifications ${status}`, 'success');
    });
}

// Toggle edit mode
window.toggleEdit = function(section) {
    const form = document.getElementById(`${section}Form`);
    const actions = document.getElementById(`${section}Actions`);
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = false;
    });
    
    actions.style.display = 'flex';
};

// Cancel edit
window.cancelEdit = function(section) {
    const form = document.getElementById(`${section}Form`);
    const actions = document.getElementById(`${section}Actions`);
    const inputs = form.querySelectorAll('input, select, textarea');
    
    // Restore original values
    Object.keys(originalValues[section]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.value = originalValues[section][key];
        }
    });
    
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    actions.style.display = 'none';
};

// Save personal info
window.savePersonalInfo = function() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const dob = document.getElementById('dob').value;
    const gender = document.getElementById('gender').value;
    const address = document.getElementById('address').value;
    
    if (!fullName || !email || !phone || !dob) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    // Update original values
    originalValues.personal = {
        fullName, email, phone, dob, gender, address
    };
    
    // Disable form
    const form = document.getElementById('personalForm');
    const actions = document.getElementById('personalActions');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    actions.style.display = 'none';
    showToast('Personal information updated successfully!', 'success');
};

// Save medical info
window.saveMedicalInfo = function() {
    const bloodGroup = document.getElementById('bloodGroup').value;
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const allergies = document.getElementById('allergies').value;
    const medications = document.getElementById('medications').value;
    const conditions = document.getElementById('conditions').value;
    
    // Update original values
    originalValues.medical = {
        bloodGroup, weight, height, allergies, medications, conditions
    };
    
    // Disable form
    const form = document.getElementById('medicalForm');
    const actions = document.getElementById('medicalActions');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    actions.style.display = 'none';
    showToast('Medical information updated successfully!', 'success');
};

// Save emergency info
window.saveEmergencyInfo = function() {
    const emergencyName = document.getElementById('emergencyName').value;
    const emergencyPhone = document.getElementById('emergencyPhone').value;
    const emergencyRelation = document.getElementById('emergencyRelation').value;
    
    if (!emergencyName || !emergencyPhone) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    // Update original values
    originalValues.emergency = {
        emergencyName, emergencyPhone, emergencyRelation
    };
    
    // Disable form
    const form = document.getElementById('emergencyForm');
    const actions = document.getElementById('emergencyActions');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    actions.style.display = 'none';
    showToast('Emergency contact updated successfully!', 'success');
};

// Save insurance info
window.saveInsuranceInfo = function() {
    const insuranceProvider = document.getElementById('insuranceProvider').value;
    const policyNumber = document.getElementById('policyNumber').value;
    const insuranceExpiry = document.getElementById('insuranceExpiry').value;
    
    // Update original values
    originalValues.insurance = {
        insuranceProvider, policyNumber, insuranceExpiry
    };
    
    // Disable form
    const form = document.getElementById('insuranceForm');
    const actions = document.getElementById('insuranceActions');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = true;
    });
    
    actions.style.display = 'none';
    showToast('Insurance information updated successfully!', 'success');
};

// Open change password modal
window.openChangePasswordModal = function() {
    document.getElementById('passwordModal').classList.add('show');
};

// Close change password modal
window.closePasswordModal = function() {
    document.getElementById('passwordModal').classList.remove('show');
    document.getElementById('passwordForm').reset();
};

// Change password
window.changePassword = function() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!currentPassword || !newPassword || !confirmPassword) {
        showToast('Please fill all password fields', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showToast('New password must be at least 6 characters', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showToast('New passwords do not match', 'error');
        return;
    }
    
    // In real app, this would verify current password and update
    showToast('Password changed successfully!', 'success');
    closePasswordModal();
};

// Download data
window.downloadData = function() {
    showToast('Preparing your data for download...', 'info');
    
    setTimeout(() => {
        const data = {
            personalInfo: originalValues.personal,
            medicalInfo: originalValues.medical,
            emergencyContact: originalValues.emergency,
            insuranceInfo: originalValues.insurance,
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `medical-records-${new Date().getTime()}.json`;
        link.click();
        
        showToast('Your data has been downloaded!', 'success');
    }, 1500);
};

// Logout
window.logout = function() {
    showToast('Logging out...', 'info');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
};

// Toast notification
function showToast(message, type = 'success') {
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
    
    if (type === 'success') {
        icon.className = 'fas fa-check-circle';
    } else if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle';
    } else if (type === 'info') {
        icon.className = 'fas fa-info-circle';
    }
    
    toastMessage.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Modal backdrop click
document.getElementById('passwordModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closePasswordModal();
    }
});
