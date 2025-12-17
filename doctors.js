// Doctors Page JavaScript

// All doctors data
const allDoctors = [
    // Cardiology
    { id: 'dr-card-1', name: 'Dr. Sarah Johnson', department: 'Cardiology', specialization: 'Heart Specialist', experience: '15 years', qualification: 'MD, DM (Cardiology)', availability: 'Mon-Fri: 9AM-5PM', rating: 4.8, patients: 2500, image: 'fas fa-user-md' },
    { id: 'dr-card-2', name: 'Dr. Michael Chen', department: 'Cardiology', specialization: 'Cardiac Surgeon', experience: '20 years', qualification: 'MD, MCh (Cardiothoracic Surgery)', availability: 'Mon-Sat: 10AM-4PM', rating: 4.9, patients: 3200, image: 'fas fa-user-md' },
    { id: 'dr-card-3', name: 'Dr. Emily Davis', department: 'Cardiology', specialization: 'Interventional Cardiologist', experience: '12 years', qualification: 'MD, DM (Cardiology)', availability: 'Tue-Sat: 9AM-6PM', rating: 4.7, patients: 1800, image: 'fas fa-user-md' },
    
    // Orthopedics
    { id: 'dr-ortho-1', name: 'Dr. Robert Williams', department: 'Orthopedics', specialization: 'Joint Specialist', experience: '18 years', qualification: 'MS (Orthopedics)', availability: 'Mon-Fri: 9AM-5PM', rating: 4.8, patients: 2200, image: 'fas fa-user-md' },
    { id: 'dr-ortho-2', name: 'Dr. Lisa Martinez', department: 'Orthopedics', specialization: 'Sports Medicine', experience: '10 years', qualification: 'MS (Orthopedics), DNB', availability: 'Mon-Sat: 10AM-6PM', rating: 4.6, patients: 1500, image: 'fas fa-user-md' },
    { id: 'dr-ortho-3', name: 'Dr. James Anderson', department: 'Orthopedics', specialization: 'Spine Surgeon', experience: '22 years', qualification: 'MS, MCh (Spine Surgery)', availability: 'Tue-Sat: 11AM-5PM', rating: 4.9, patients: 2800, image: 'fas fa-user-md' },
    
    // Pediatrics
    { id: 'dr-pedia-1', name: 'Dr. Amanda Taylor', department: 'Pediatrics', specialization: 'Child Specialist', experience: '14 years', qualification: 'MD (Pediatrics)', availability: 'Mon-Fri: 9AM-6PM', rating: 4.9, patients: 3500, image: 'fas fa-user-md' },
    { id: 'dr-pedia-2', name: 'Dr. David Brown', department: 'Pediatrics', specialization: 'Neonatologist', experience: '16 years', qualification: 'MD, DM (Neonatology)', availability: 'Mon-Sat: 10AM-5PM', rating: 4.8, patients: 2100, image: 'fas fa-user-md' },
    { id: 'dr-pedia-3', name: 'Dr. Jennifer Lee', department: 'Pediatrics', specialization: 'Pediatric Surgeon', experience: '13 years', qualification: 'MS, MCh (Pediatric Surgery)', availability: 'Tue-Sat: 9AM-4PM', rating: 4.7, patients: 1600, image: 'fas fa-user-md' },
    
    // General Medicine
    { id: 'dr-gen-1', name: 'Dr. Christopher White', department: 'General Medicine', specialization: 'General Physician', experience: '25 years', qualification: 'MBBS, MD (Medicine)', availability: 'Mon-Sat: 9AM-7PM', rating: 4.7, patients: 4200, image: 'fas fa-user-md' },
    { id: 'dr-gen-2', name: 'Dr. Maria Garcia', department: 'General Medicine', specialization: 'Internal Medicine', experience: '17 years', qualification: 'MD (Internal Medicine)', availability: 'Mon-Fri: 10AM-6PM', rating: 4.8, patients: 2900, image: 'fas fa-user-md' },
    { id: 'dr-gen-3', name: 'Dr. Thomas Wilson', department: 'General Medicine', specialization: 'Family Medicine', experience: '19 years', qualification: 'MBBS, MD', availability: 'Mon-Sat: 9AM-5PM', rating: 4.6, patients: 3100, image: 'fas fa-user-md' },
    
    // Dermatology
    { id: 'dr-derm-1', name: 'Dr. Patricia Moore', department: 'Dermatology', specialization: 'Skin Specialist', experience: '12 years', qualification: 'MD (Dermatology)', availability: 'Mon-Fri: 10AM-6PM', rating: 4.8, patients: 1900, image: 'fas fa-user-md' },
    { id: 'dr-derm-2', name: 'Dr. Daniel Jackson', department: 'Dermatology', specialization: 'Cosmetic Dermatologist', experience: '11 years', qualification: 'MD, DNB (Dermatology)', availability: 'Tue-Sat: 11AM-7PM', rating: 4.7, patients: 1400, image: 'fas fa-user-md' },
    
    // ENT
    { id: 'dr-ent-1', name: 'Dr. Michelle Thompson', department: 'ENT', specialization: 'ENT Specialist', experience: '15 years', qualification: 'MS (ENT)', availability: 'Mon-Fri: 9AM-5PM', rating: 4.7, patients: 2000, image: 'fas fa-user-md' },
    { id: 'dr-ent-2', name: 'Dr. Kevin Harris', department: 'ENT', specialization: 'Head & Neck Surgeon', experience: '18 years', qualification: 'MS, MCh (ENT)', availability: 'Tue-Sat: 10AM-6PM', rating: 4.8, patients: 2300, image: 'fas fa-user-md' },
    
    // Neurology
    { id: 'dr-neuro-1', name: 'Dr. Rachel Clark', department: 'Neurology', specialization: 'Neurologist', experience: '16 years', qualification: 'MD, DM (Neurology)', availability: 'Mon-Fri: 10AM-5PM', rating: 4.9, patients: 2400, image: 'fas fa-user-md' },
    { id: 'dr-neuro-2', name: 'Dr. Steven Lewis', department: 'Neurology', specialization: 'Neurosurgeon', experience: '21 years', qualification: 'MS, MCh (Neurosurgery)', availability: 'Mon-Sat: 11AM-6PM', rating: 4.9, patients: 2700, image: 'fas fa-user-md' },
    
    // Gynecology
    { id: 'dr-gyn-1', name: 'Dr. Laura Robinson', department: 'Gynecology', specialization: 'Gynecologist', experience: '14 years', qualification: 'MD (Gynecology)', availability: 'Mon-Fri: 9AM-6PM', rating: 4.8, patients: 2600, image: 'fas fa-user-md' },
    { id: 'dr-gyn-2', name: 'Dr. Nancy Walker', department: 'Gynecology', specialization: 'Obstetrician', experience: '17 years', qualification: 'MD, DNB (OB/GYN)', availability: 'Mon-Sat: 10AM-7PM', rating: 4.9, patients: 3000, image: 'fas fa-user-md' }
];

let filteredDoctors = [...allDoctors];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadDoctors();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchDoctor');
    const departmentFilter = document.getElementById('departmentFilter');
    
    searchInput.addEventListener('input', filterDoctors);
    departmentFilter.addEventListener('change', filterDoctors);
}

// Filter doctors based on search and department
function filterDoctors() {
    const searchTerm = document.getElementById('searchDoctor').value.toLowerCase();
    const selectedDepartment = document.getElementById('departmentFilter').value;
    
    filteredDoctors = allDoctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm) ||
                            doctor.specialization.toLowerCase().includes(searchTerm);
        const matchesDepartment = !selectedDepartment || doctor.department === selectedDepartment;
        
        return matchesSearch && matchesDepartment;
    });
    
    loadDoctors();
}

// Load doctors into grid
function loadDoctors() {
    const grid = document.getElementById('doctorsGrid');
    
    if (filteredDoctors.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="text-align: center; padding: 60px 20px; grid-column: 1/-1;">
                <i class="fas fa-user-md" style="font-size: 64px; color: #ccc; margin-bottom: 20px;"></i>
                <h3 style="color: #6c757d;">No doctors found</h3>
                <p style="color: #6c757d;">Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredDoctors.map(doctor => `
        <div class="doctor-card" onclick="showDoctorDetails('${doctor.id}')">
            <div class="doctor-image">
                <i class="${doctor.image}"></i>
            </div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <p class="specialization">${doctor.specialization}</p>
                <p class="department">
                    <i class="fas fa-hospital-alt"></i> ${doctor.department}
                </p>
                <p class="experience">
                    <i class="fas fa-award"></i> ${doctor.experience} experience
                </p>
                <div class="doctor-stats">
                    <div class="stat">
                        <i class="fas fa-star" style="color: #ffc107;"></i>
                        <span>${doctor.rating}</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-users"></i>
                        <span>${doctor.patients}+ patients</span>
                    </div>
                </div>
                <div class="doctor-actions">
                    <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); bookWithDoctor('${doctor.id}')">
                        <i class="fas fa-calendar-plus"></i> Book Now
                    </button>
                    <button class="btn btn-secondary btn-small" onclick="event.stopPropagation(); showDoctorDetails('${doctor.id}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show doctor details in modal
window.showDoctorDetails = function(doctorId) {
    const doctor = allDoctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    const modal = document.getElementById('doctorModal');
    const modalTitle = document.getElementById('doctorModalTitle');
    const modalBody = document.getElementById('doctorModalBody');
    
    modalTitle.textContent = doctor.name;
    modalBody.innerHTML = `
        <div class="doctor-details-full">
            <div class="doctor-header-full">
                <div class="doctor-image-large">
                    <i class="${doctor.image}"></i>
                </div>
                <div class="doctor-header-info">
                    <h2>${doctor.name}</h2>
                    <p class="specialization-large">${doctor.specialization}</p>
                    <p class="department-large">
                        <i class="fas fa-hospital-alt"></i> ${doctor.department}
                    </p>
                    <div class="rating-large">
                        <i class="fas fa-star" style="color: #ffc107;"></i>
                        <span>${doctor.rating}/5.0</span>
                        <span style="color: #6c757d;">(${doctor.patients}+ patients)</span>
                    </div>
                </div>
            </div>
            <div class="doctor-info-grid">
                <div class="info-item">
                    <i class="fas fa-graduation-cap"></i>
                    <div>
                        <strong>Qualification</strong>
                        <p>${doctor.qualification}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-award"></i>
                    <div>
                        <strong>Experience</strong>
                        <p>${doctor.experience}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>Availability</strong>
                        <p>${doctor.availability}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="fas fa-users"></i>
                    <div>
                        <strong>Patients Treated</strong>
                        <p>${doctor.patients}+</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
};

// Close doctor modal
window.closeDoctorModal = function() {
    document.getElementById('doctorModal').classList.remove('show');
};

// Book with specific doctor
window.bookWithDoctor = function(doctorId) {
    const doctor = allDoctors.find(d => d.id === doctorId);
    if (!doctor) return;
    
    // Store doctor info in session storage
    sessionStorage.setItem('selectedDoctor', JSON.stringify(doctor));
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html?doctor=' + doctorId;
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
document.getElementById('doctorModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeDoctorModal();
    }
});
