// Sample Firestore Initialization Script
// This script helps you populate the Firestore database with sample data
// Run this once after setting up Firebase to add departments and doctors

import { 
    collection,
    doc, 
    setDoc 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Department and Doctor Data
const departments = [
    {
        id: 'cardiology',
        name: 'Cardiology',
        description: 'Heart and cardiovascular care',
        icon: 'fa-heart-pulse',
        doctors: [
            {
                id: 'dr-card-1',
                name: 'Dr. Sarah Johnson',
                specialization: 'Heart Specialist',
                qualification: 'MD, DM (Cardiology)',
                experience: '15 years',
                availability: ['Monday', 'Tuesday', 'Wednesday', 'Friday']
            },
            {
                id: 'dr-card-2',
                name: 'Dr. Michael Chen',
                specialization: 'Cardiac Surgeon',
                qualification: 'MS, MCh (Cardiothoracic Surgery)',
                experience: '20 years',
                availability: ['Tuesday', 'Thursday', 'Saturday']
            },
            {
                id: 'dr-card-3',
                name: 'Dr. Emily Davis',
                specialization: 'Interventional Cardiologist',
                qualification: 'MD, DM, FSCAI',
                experience: '12 years',
                availability: ['Monday', 'Wednesday', 'Friday']
            }
        ]
    },
    {
        id: 'orthopedics',
        name: 'Orthopedics',
        description: 'Bone and joint care',
        icon: 'fa-bone',
        doctors: [
            {
                id: 'dr-ortho-1',
                name: 'Dr. Robert Williams',
                specialization: 'Joint Specialist',
                qualification: 'MS (Ortho), DNB',
                experience: '18 years',
                availability: ['Monday', 'Tuesday', 'Thursday', 'Friday']
            },
            {
                id: 'dr-ortho-2',
                name: 'Dr. Lisa Martinez',
                specialization: 'Sports Medicine',
                qualification: 'MD, Fellowship Sports Medicine',
                experience: '10 years',
                availability: ['Wednesday', 'Thursday', 'Saturday']
            },
            {
                id: 'dr-ortho-3',
                name: 'Dr. James Anderson',
                specialization: 'Spine Surgeon',
                qualification: 'MS, MCh (Spine Surgery)',
                experience: '22 years',
                availability: ['Tuesday', 'Friday', 'Saturday']
            }
        ]
    },
    {
        id: 'pediatrics',
        name: 'Pediatrics',
        description: 'Child healthcare',
        icon: 'fa-child',
        doctors: [
            {
                id: 'dr-pedia-1',
                name: 'Dr. Amanda Taylor',
                specialization: 'Child Specialist',
                qualification: 'MD (Pediatrics), DCH',
                experience: '14 years',
                availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
            },
            {
                id: 'dr-pedia-2',
                name: 'Dr. David Brown',
                specialization: 'Neonatologist',
                qualification: 'MD, DM (Neonatology)',
                experience: '16 years',
                availability: ['Monday', 'Wednesday', 'Friday']
            },
            {
                id: 'dr-pedia-3',
                name: 'Dr. Jennifer Lee',
                specialization: 'Pediatric Surgeon',
                qualification: 'MS, MCh (Pediatric Surgery)',
                experience: '13 years',
                availability: ['Tuesday', 'Thursday', 'Saturday']
            }
        ]
    },
    {
        id: 'general-medicine',
        name: 'General Medicine',
        description: 'Primary care and internal medicine',
        icon: 'fa-stethoscope',
        doctors: [
            {
                id: 'dr-gen-1',
                name: 'Dr. Christopher White',
                specialization: 'General Physician',
                qualification: 'MBBS, MD (Medicine)',
                experience: '25 years',
                availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
            },
            {
                id: 'dr-gen-2',
                name: 'Dr. Maria Garcia',
                specialization: 'Internal Medicine',
                qualification: 'MD, DM (Internal Medicine)',
                experience: '17 years',
                availability: ['Monday', 'Wednesday', 'Friday']
            },
            {
                id: 'dr-gen-3',
                name: 'Dr. Thomas Wilson',
                specialization: 'Family Medicine',
                qualification: 'MD, DNB (Family Medicine)',
                experience: '19 years',
                availability: ['Tuesday', 'Thursday', 'Saturday']
            }
        ]
    },
    {
        id: 'dermatology',
        name: 'Dermatology',
        description: 'Skin, hair, and nail care',
        icon: 'fa-spa',
        doctors: [
            {
                id: 'dr-derm-1',
                name: 'Dr. Patricia Moore',
                specialization: 'Skin Specialist',
                qualification: 'MD (Dermatology), DDV',
                experience: '11 years',
                availability: ['Monday', 'Wednesday', 'Friday']
            },
            {
                id: 'dr-derm-2',
                name: 'Dr. Daniel Jackson',
                specialization: 'Cosmetic Dermatologist',
                qualification: 'MD, Fellowship Aesthetic Medicine',
                experience: '9 years',
                availability: ['Tuesday', 'Thursday', 'Saturday']
            }
        ]
    },
    {
        id: 'ent',
        name: 'ENT',
        description: 'Ear, nose, and throat care',
        icon: 'fa-head-side-mask',
        doctors: [
            {
                id: 'dr-ent-1',
                name: 'Dr. Michelle Thompson',
                specialization: 'ENT Specialist',
                qualification: 'MS (ENT), DNB',
                experience: '15 years',
                availability: ['Monday', 'Tuesday', 'Thursday', 'Friday']
            },
            {
                id: 'dr-ent-2',
                name: 'Dr. Kevin Harris',
                specialization: 'Head & Neck Surgeon',
                qualification: 'MS, MCh (Head & Neck Surgery)',
                experience: '18 years',
                availability: ['Wednesday', 'Friday', 'Saturday']
            }
        ]
    },
    {
        id: 'neurology',
        name: 'Neurology',
        description: 'Brain and nervous system care',
        icon: 'fa-brain',
        doctors: [
            {
                id: 'dr-neuro-1',
                name: 'Dr. Rachel Clark',
                specialization: 'Neurologist',
                qualification: 'MD, DM (Neurology)',
                experience: '16 years',
                availability: ['Monday', 'Wednesday', 'Friday']
            },
            {
                id: 'dr-neuro-2',
                name: 'Dr. Steven Lewis',
                specialization: 'Neurosurgeon',
                qualification: 'MS, MCh (Neurosurgery)',
                experience: '21 years',
                availability: ['Tuesday', 'Thursday', 'Saturday']
            }
        ]
    },
    {
        id: 'gynecology',
        name: 'Gynecology',
        description: 'Women\'s health care',
        icon: 'fa-person-dress',
        doctors: [
            {
                id: 'dr-gyn-1',
                name: 'Dr. Laura Robinson',
                specialization: 'Gynecologist',
                qualification: 'MD, DGO',
                experience: '14 years',
                availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
            },
            {
                id: 'dr-gyn-2',
                name: 'Dr. Nancy Walker',
                specialization: 'Obstetrician',
                qualification: 'MD, DNB (OBG)',
                experience: '17 years',
                availability: ['Tuesday', 'Thursday', 'Friday', 'Saturday']
            }
        ]
    }
];

// Function to initialize Firestore with sample data
async function initializeFirestore() {
    console.log('Starting Firestore initialization...');
    
    try {
        // Add departments
        for (const dept of departments) {
            const { doctors, ...deptData } = dept;
            
            // Save department
            await setDoc(doc(window.db, 'departments', dept.id), deptData);
            console.log(`Added department: ${dept.name}`);
            
            // Save doctors for this department
            for (const doctor of doctors) {
                await setDoc(doc(window.db, 'doctors', doctor.id), {
                    ...doctor,
                    departmentId: dept.id,
                    departmentName: dept.name
                });
                console.log(`Added doctor: ${doctor.name}`);
            }
        }
        
        console.log('✅ Firestore initialization completed successfully!');
        alert('Database initialized successfully! You can now use the application.');
        
    } catch (error) {
        console.error('❌ Error initializing Firestore:', error);
        alert('Error initializing database. Check console for details.');
    }
}

// Instructions
console.log(`
==========================================
FIRESTORE INITIALIZATION SCRIPT
==========================================

INSTRUCTIONS:
1. Make sure firebase-config.js is properly configured
2. Open the browser console (F12)
3. Run: initializeFirestore()
4. Wait for completion message

This will populate your Firestore database with:
- 8 departments
- 20+ doctors with their details

NOTE: This is optional. The app works without this data,
but having sample data makes it easier to test and demo.

==========================================
`);

// Make function available globally for manual execution
window.initializeFirestore = initializeFirestore;

// Optionally auto-run on page load (uncomment if needed)
// document.addEventListener('DOMContentLoaded', () => {
//     if (confirm('Initialize Firestore with sample data?')) {
//         initializeFirestore();
//     }
// });
