// Appointment History JavaScript

// Sample appointments data (in real app, this would come from database)
let appointments = [
    {
        id: 'apt-001',
        patientName: 'John Doe',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Cardiology',
        date: '2024-01-15',
        time: '10:00',
        status: 'completed',
        symptoms: 'Chest pain and shortness of breath',
        diagnosis: 'Mild hypertension',
        prescription: 'Beta blockers, lifestyle modifications',
        notes: 'Follow-up required in 2 weeks'
    },
    {
        id: 'apt-002',
        patientName: 'John Doe',
        doctorName: 'Dr. Robert Williams',
        department: 'Orthopedics',
        date: '2024-01-20',
        time: '14:00',
        status: 'cancelled',
        symptoms: 'Knee pain',
        cancelReason: 'Patient conflict'
    },
    {
        id: 'apt-003',
        patientName: 'John Doe',
        doctorName: 'Dr. Amanda Taylor',
        department: 'Pediatrics',
        date: getTodayDate(),
        time: '11:00',
        status: 'upcoming',
        symptoms: 'Regular checkup for child'
    },
    {
        id: 'apt-004',
        patientName: 'John Doe',
        doctorName: 'Dr. Christopher White',
        department: 'General Medicine',
        date: getDateAfterDays(2),
        time: '09:00',
        status: 'upcoming',
        symptoms: 'Fever and cough'
    },
    {
        id: 'apt-005',
        patientName: 'John Doe',
        doctorName: 'Dr. Patricia Moore',
        department: 'Dermatology',
        date: '2024-01-10',
        time: '15:00',
        status: 'completed',
        symptoms: 'Skin rash',
        diagnosis: 'Allergic dermatitis',
        prescription: 'Antihistamines, topical cream'
    }
];

let filteredAppointments = [...appointments];

// Helper functions for dates
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

function getDateAfterDays(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadAppointments();
    updateStatistics();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    const statusFilter = document.getElementById('statusFilter');
    const dateFilter = document.getElementById('dateFilter');
    
    statusFilter.addEventListener('change', filterAppointments);
    dateFilter.addEventListener('change', function() {
        const customRange = document.getElementById('customDateRange');
        if (this.value === 'custom') {
            customRange.style.display = 'flex';
        } else {
            customRange.style.display = 'none';
            filterAppointments();
        }
    });
}

// Update statistics
function updateStatistics() {
    const total = appointments.length;
    const upcoming = appointments.filter(a => a.status === 'upcoming').length;
    const completed = appointments.filter(a => a.status === 'completed').length;
    const cancelled = appointments.filter(a => a.status === 'cancelled').length;
    
    document.getElementById('totalAppointments').textContent = total;
    document.getElementById('upcomingCount').textContent = upcoming;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('cancelledCount').textContent = cancelled;
}

// Filter appointments
function filterAppointments() {
    const statusFilter = document.getElementById('statusFilter').value;
    const dateFilter = document.getElementById('dateFilter').value;
    
    filteredAppointments = appointments.filter(appointment => {
        const matchesStatus = !statusFilter || appointment.status === statusFilter;
        let matchesDate = true;
        
        if (dateFilter === 'today') {
            matchesDate = appointment.date === getTodayDate();
        } else if (dateFilter === 'week') {
            const weekFromNow = new Date();
            weekFromNow.setDate(weekFromNow.getDate() + 7);
            matchesDate = new Date(appointment.date) <= weekFromNow;
        } else if (dateFilter === 'month') {
            const monthFromNow = new Date();
            monthFromNow.setMonth(monthFromNow.getMonth() + 1);
            matchesDate = new Date(appointment.date) <= monthFromNow;
        }
        
        return matchesStatus && matchesDate;
    });
    
    loadAppointments();
}

// Apply custom date filter
window.applyCustomDateFilter = function() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) {
        showToast('Please select both start and end dates', 'error');
        return;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
        showToast('Start date must be before end date', 'error');
        return;
    }
    
    const statusFilter = document.getElementById('statusFilter').value;
    
    filteredAppointments = appointments.filter(appointment => {
        const appointmentDate = new Date(appointment.date);
        const matchesStatus = !statusFilter || appointment.status === statusFilter;
        const matchesDate = appointmentDate >= new Date(startDate) && 
                          appointmentDate <= new Date(endDate);
        
        return matchesStatus && matchesDate;
    });
    
    loadAppointments();
    showToast('Custom date filter applied', 'success');
};

// Load appointments
function loadAppointments() {
    const container = document.getElementById('appointmentsContainer');
    
    if (filteredAppointments.length === 0) {
        container.innerHTML = `
            <div class="no-appointments" style="text-align: center; padding: 60px 20px;">
                <i class="fas fa-calendar-times" style="font-size: 64px; color: #ccc; margin-bottom: 20px;"></i>
                <h3 style="color: #6c757d;">No appointments found</h3>
                <p style="color: #6c757d;">Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    // Sort by date (newest first)
    const sortedAppointments = [...filteredAppointments].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });
    
    container.innerHTML = sortedAppointments.map(appointment => `
        <div class="appointment-card ${appointment.status}">
            <div class="appointment-header">
                <div class="appointment-info">
                    <h3>${appointment.doctorName}</h3>
                    <p class="department">
                        <i class="fas fa-hospital-alt"></i> ${appointment.department}
                    </p>
                </div>
                <span class="status-badge ${appointment.status}">
                    ${getStatusIcon(appointment.status)} ${appointment.status.toUpperCase()}
                </span>
            </div>
            <div class="appointment-details">
                <div class="detail-item">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(appointment.date)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${formatTime(appointment.time)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-user"></i>
                    <span>${appointment.patientName}</span>
                </div>
            </div>
            <div class="appointment-symptoms">
                <strong>Reason:</strong> ${appointment.symptoms}
            </div>
            <div class="appointment-actions">
                <button class="btn btn-primary btn-small" onclick="viewAppointmentDetails('${appointment.id}')">
                    <i class="fas fa-eye"></i> View Details
                </button>
                ${appointment.status === 'upcoming' ? `
                    <button class="btn btn-secondary btn-small" onclick="rescheduleAppointment('${appointment.id}')">
                        <i class="fas fa-calendar-alt"></i> Reschedule
                    </button>
                    <button class="btn btn-danger btn-small" onclick="cancelAppointment('${appointment.id}')">
                        <i class="fas fa-times"></i> Cancel
                    </button>
                ` : ''}
                ${appointment.status === 'completed' ? `
                    <button class="btn btn-success btn-small" onclick="downloadPrescription('${appointment.id}')">
                        <i class="fas fa-download"></i> Download Prescription
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Get status icon
function getStatusIcon(status) {
    switch(status) {
        case 'upcoming': return '<i class="fas fa-clock"></i>';
        case 'completed': return '<i class="fas fa-check-circle"></i>';
        case 'cancelled': return '<i class="fas fa-times-circle"></i>';
        default: return '';
    }
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Format time
function formatTime(timeStr) {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
}

// View appointment details
window.viewAppointmentDetails = function(appointmentId) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    const modal = document.getElementById('appointmentModal');
    const modalBody = document.getElementById('appointmentModalBody');
    
    modalBody.innerHTML = `
        <div class="appointment-details-full">
            <div class="detail-section">
                <h3><i class="fas fa-info-circle"></i> Basic Information</h3>
                <div class="detail-grid">
                    <div class="detail-item-full">
                        <strong>Appointment ID:</strong>
                        <span>${appointment.id}</span>
                    </div>
                    <div class="detail-item-full">
                        <strong>Status:</strong>
                        <span class="status-badge ${appointment.status}">
                            ${appointment.status.toUpperCase()}
                        </span>
                    </div>
                    <div class="detail-item-full">
                        <strong>Patient Name:</strong>
                        <span>${appointment.patientName}</span>
                    </div>
                    <div class="detail-item-full">
                        <strong>Doctor:</strong>
                        <span>${appointment.doctorName}</span>
                    </div>
                    <div class="detail-item-full">
                        <strong>Department:</strong>
                        <span>${appointment.department}</span>
                    </div>
                    <div class="detail-item-full">
                        <strong>Date & Time:</strong>
                        <span>${formatDate(appointment.date)} at ${formatTime(appointment.time)}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-notes-medical"></i> Medical Information</h3>
                <div class="detail-item-full">
                    <strong>Symptoms/Reason:</strong>
                    <p>${appointment.symptoms}</p>
                </div>
                ${appointment.diagnosis ? `
                    <div class="detail-item-full">
                        <strong>Diagnosis:</strong>
                        <p>${appointment.diagnosis}</p>
                    </div>
                ` : ''}
                ${appointment.prescription ? `
                    <div class="detail-item-full">
                        <strong>Prescription:</strong>
                        <p>${appointment.prescription}</p>
                    </div>
                ` : ''}
                ${appointment.notes ? `
                    <div class="detail-item-full">
                        <strong>Doctor's Notes:</strong>
                        <p>${appointment.notes}</p>
                    </div>
                ` : ''}
                ${appointment.cancelReason ? `
                    <div class="detail-item-full">
                        <strong>Cancellation Reason:</strong>
                        <p>${appointment.cancelReason}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.add('show');
};

// Close appointment modal
window.closeAppointmentModal = function() {
    document.getElementById('appointmentModal').classList.remove('show');
};

// Reschedule appointment
window.rescheduleAppointment = function(appointmentId) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    document.getElementById('rescheduleAppointmentId').value = appointmentId;
    document.getElementById('rescheduleModal').classList.add('show');
};

// Close reschedule modal
window.closeRescheduleModal = function() {
    document.getElementById('rescheduleModal').classList.remove('show');
    document.getElementById('rescheduleForm').reset();
};

// Confirm reschedule
window.confirmReschedule = function() {
    const appointmentId = document.getElementById('rescheduleAppointmentId').value;
    const newDate = document.getElementById('rescheduleDate').value;
    const newTime = document.getElementById('rescheduleTime').value;
    const reason = document.getElementById('rescheduleReason').value;
    
    if (!newDate || !newTime) {
        showToast('Please select both date and time', 'error');
        return;
    }
    
    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
        appointment.date = newDate;
        appointment.time = newTime;
        showToast('Appointment rescheduled successfully!', 'success');
        closeRescheduleModal();
        filterAppointments();
    }
};

// Cancel appointment
window.cancelAppointment = function(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        const appointment = appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = 'cancelled';
            appointment.cancelReason = 'Cancelled by patient';
            showToast('Appointment cancelled successfully', 'info');
            filterAppointments();
            updateStatistics();
        }
    }
};

// Download prescription
window.downloadPrescription = function(appointmentId) {
    const appointment = appointments.find(a => a.id === appointmentId);
    if (!appointment || !appointment.prescription) {
        showToast('No prescription available', 'error');
        return;
    }
    
    showToast('Downloading prescription...', 'info');
    setTimeout(() => {
        showToast('Prescription downloaded successfully!', 'success');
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
document.getElementById('appointmentModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeAppointmentModal();
    }
});

document.getElementById('rescheduleModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeRescheduleModal();
    }
});
