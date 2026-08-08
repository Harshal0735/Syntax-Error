// ==========================================================================
// 1. REALISTIC MOCK DATA
// ==========================================================================
const mockDoctors = [
    { id: 1, name: "Dr. Rajesh Khanna", specialty: "Cardiologist", location: "Nagpur, MH", rating: 4.9, img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 2, name: "Dr. Sarah Jenkins", specialty: "Orthopedic Surgeon", location: "Wanadongri, MH", rating: 4.8, img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 3, name: "Dr. Priya Deshmukh", specialty: "Neurologist", location: "Mumbai, MH", rating: 4.9, img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 4, name: "Dr. James Carter", specialty: "General Physician", location: "Pune, MH", rating: 4.7, img: "https://randomuser.me/api/portraits/men/46.jpg" },
    { id: 5, name: "Dr. Aisha Patel", specialty: "Dermatologist", location: "Nagpur, MH", rating: 4.6, img: "https://randomuser.me/api/portraits/women/36.jpg" }
];

const mockRecords = [
    { id: "MH-2026-991A", title: "Official Govt. COVID-19 Certificate", date: "Jan 15, 2026", type: "Immunization", notes: "Fully vaccinated. Verified by MoHFW." },
    { id: "LAB-8821-XYZ", title: "Complete Blood Count (CBC)", date: "August 2, 2026", type: "Lab Pathology", notes: "All parameters normal. Hemoglobin 14.2 g/dL." },
    { id: "RAD-4439-QWE", title: "Orthopedic MRI Scan", date: "May 10, 2026", type: "Radiology", notes: "Mild L4-L5 disc bulge. Verified by Dr. Jenkins." }
];

// Extract unique lists for auto-suggest
const specialtiesList = [...new Set(mockDoctors.map(d => d.specialty))];
const locationsList = [...new Set(mockDoctors.map(d => d.location))];

// ==========================================================================
// 2. INITIALIZATION & UTILITIES
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    renderDoctors(mockDoctors);
    renderRecords();
});

function showToast(message, icon = "fa-check-circle", color = "#10b981") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeft = `4px solid ${color}`;
    toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${color}; font-size: 1.2rem;"></i> <span style="color:var(--secondary);">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`${tabId}-section`).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    
    document.getElementById('hero-header').style.display = tabId === 'search' ? 'flex' : 'none';

    // Handle Camera Lifecycle
    if (tabId === 'scanner') startCamera();
    else stopCamera();
}

// ==========================================================================
// 3. 🔍 LIVE SEARCH & AUTO-SUGGEST
// ==========================================================================
function showSuggestions(type) {
    const inputVal = document.getElementById(`filter-${type}`).value.toLowerCase();
    const suggestBox = document.getElementById(`suggest-${type}`);
    suggestBox.innerHTML = '';
    
    if (!inputVal) {
        suggestBox.classList.remove('active');
        return;
    }

    const list = type === 'specialty' ? specialtiesList : locationsList;
    const matches = list.filter(item => item.toLowerCase().includes(inputVal));

    if (matches.length > 0) {
        suggestBox.classList.add('active');
        matches.forEach(match => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.innerText = match;
            div.onclick = () => {
                document.getElementById(`filter-${type}`).value = match;
                suggestBox.classList.remove('active');
                filterDoctors(); // Auto-search on click
            };
            suggestBox.appendChild(div);
        });
    } else {
        suggestBox.classList.remove('active');
    }
}

// Hide suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.input-wrapper')) {
        document.querySelectorAll('.suggestions-box').forEach(box => box.classList.remove('active'));
    }
});

function renderDoctors(doctorsToRender) {
    const container = document.getElementById('doctors-container');
    container.innerHTML = ''; 
    
    if (doctorsToRender.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b;">No specialists found matching your criteria.</p>`;
        return;
    }

    doctorsToRender.forEach(doc => {
        container.innerHTML += `
            <div class="doctor-card">
                <img src="${doc.img}" class="doc-img" alt="${doc.name}">
                <h3>${doc.name}</h3>
                <p class="spec">${doc.specialty}</p>
                <p class="loc"><i class="fa-solid fa-location-dot"></i> ${doc.location}</p>
                <p class="rating"><i class="fa-solid fa-star"></i> ${doc.rating} / 5.0</p><br>
                <button class="primary-btn" onclick="openModal('${doc.name}', '${doc.specialty}', '${doc.img}')">Book Appointment</button>
            </div>`;
    });
}

function filterDoctors() {
    const spec = document.getElementById('filter-specialty').value.toLowerCase();
    const loc = document.getElementById('filter-location').value.toLowerCase();
    const filtered = mockDoctors.filter(d => d.specialty.toLowerCase().includes(spec) && d.location.toLowerCase().includes(loc));
    renderDoctors(filtered);
}

// ==========================================================================
// 4. 📷 SMART SCANNER (CAPTURE & UPLOAD)
// ==========================================================================
let currentStream = null;

async function startCamera() {
    const video = document.getElementById('camera-feed');
    const fallbackMsg = document.getElementById('camera-fallback-msg');
    resetScanner();
    
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            video.srcObject = stream;
            currentStream = stream;
            fallbackMsg.style.display = 'none';
            video.style.display = 'block';
        } catch (err) {
            fallbackMsg.innerHTML = '<i class="fa-solid fa-video-slash"></i><br>Camera access denied.<br><span style="font-size:0.85rem">Please use the Upload button.</span>';
        }
    } else {
        fallbackMsg.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i><br>Camera API not supported.';
    }
}

function stopCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        currentStream = null;
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Hide video, show uploaded image
            document.getElementById('camera-feed').style.display = 'none';
            const preview = document.getElementById('upload-preview');
            preview.src = e.target.result;
            preview.style.display = 'block';
            document.getElementById('camera-fallback-msg').style.display = 'none';
            
            // Auto process after upload
            processImage('rx'); 
        };
        reader.readAsDataURL(file);
    }
}

function processImage(type) {
    const video = document.getElementById('camera-feed');
    const canvas = document.getElementById('capture-canvas');
    const laser = document.getElementById('scan-laser');
    const resultsDiv = document.getElementById('scan-results');
    
    // If using live camera, capture the frame to canvas
    if (video.style.display !== 'none' && currentStream) {
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        video.style.display = 'none';
        canvas.style.display = 'block';
    }
    
    // UI Loading State
    laser.classList.add('active');
    document.getElementById('btn-scan-rx').style.display = 'none';
    document.getElementById('btn-upload').style.display = 'none';
    resultsDiv.classList.add('hidden');

    // Simulate AI Processing (OCR/Vision)
    setTimeout(() => {
        laser.classList.remove('active');
        document.getElementById('btn-retake').style.display = 'inline-flex';
        resultsDiv.classList.remove('hidden');

        resultsDiv.innerHTML = `
            <div class="result-header" style="color:var(--primary)"><i class="fa-solid fa-microchip"></i> AI Extraction Complete</div>
            <ul class="result-list">
                <li><strong>Detected Text:</strong> <span>Amoxicillin 500mg</span></li>
                <li><strong>Dosage:</strong> <span>1 Capsule, 3 times a day</span></li>
                <li><strong>Analysis:</strong> <span style="color:var(--success-green); font-weight:700;">Valid Prescription format detected.</span></li>
            </ul>
            <button class="outline-btn" style="width:100%; margin-top:15px; border-radius:8px;"><i class="fa-solid fa-cloud-arrow-up"></i> Save to Official Vault</button>
        `;
        showToast("Image Processed Successfully", "fa-check-double", "var(--success-green)");
    }, 2000);
}

function resetScanner() {
    document.getElementById('capture-canvas').style.display = 'none';
    document.getElementById('upload-preview').style.display = 'none';
    
    if (currentStream) document.getElementById('camera-feed').style.display = 'block';
    
    document.getElementById('scan-laser').classList.remove('active');
    document.getElementById('scan-results').classList.add('hidden');
    document.getElementById('btn-scan-rx').style.display = 'inline-flex';
    document.getElementById('btn-upload').style.display = 'inline-flex';
    document.getElementById('btn-retake').style.display = 'none';
    document.getElementById('image-upload').value = ""; // clear input
}

// ==========================================================================
// 5. AI SYMPTOM CHECKER
// ==========================================================================
function analyzeSymptoms() {
    const inputField = document.getElementById('ai-input');
    const text = inputField.value.trim().toLowerCase();
    if (!text) return;

    const chatBox = document.getElementById('ai-chat-box');
    chatBox.innerHTML += `<div class="ai-msg sent"><div class="msg-content">${text}</div></div>`;
    inputField.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        let reply = "Based on your symptoms, I recommend a <strong>General Physician</strong>.";
        if(text.includes("headache")) reply = "I recommend booking an appointment with a <strong>Neurologist</strong>.";
        if(text.includes("heart") || text.includes("chest")) reply = "Please consult a <strong>Cardiologist</strong> immediately.";
        
        chatBox.innerHTML += `
            <div class="ai-msg received">
                <div class="ai-avatar"><i class="fa-solid fa-robot"></i></div>
                <div class="msg-content">${reply} <br><br> <button class="outline-btn" style="padding: 0.3rem 1rem; font-size:0.85rem;" onclick="switchTab('search', document.querySelectorAll('.nav-btn')[0])">Find Specialist</button></div>
            </div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1200);
}

// ==========================================================================
// 6. OFFICIAL HEALTH RECORDS
// ==========================================================================
function renderRecords() {
    const container = document.getElementById('records-list');
    container.innerHTML = '';
    mockRecords.forEach(rec => {
        container.innerHTML += `
            <div class="record-item">
                <div>
                    <div style="font-weight:700; color:var(--secondary); font-size:1.15rem;"><i class="fa-solid fa-file-waveform" style="color:var(--primary);"></i> ${rec.title}</div>
                    <div class="record-id">Record ID: ${rec.id}</div>
                    <div style="color:var(--text-light); font-size:0.85rem; margin-top:8px; font-weight:600;">${rec.type} &nbsp;|&nbsp; ${rec.date}</div>
                    <div style="color:#64748b; font-size:0.9rem; margin-top:4px;">${rec.notes}</div>
                </div>
                <button class="outline-btn" style="border-color:#cbd5e1; color:var(--text-main);"><i class="fa-solid fa-download"></i> PDF</button>
            </div>
        `;
    });
}

// ==========================================================================
// 7. BOOKING MODAL
// ==========================================================================
function openModal(name, spec, img) {
    document.getElementById('booking-doctor-preview').innerHTML = `<img src="${img}" style="width:50px; height:50px; border-radius:50%; object-fit:cover;"><div><h4 style="color:var(--secondary);">${name}</h4><p style="color:var(--text-light); font-size:0.85rem;">${spec}</p></div>`;
    document.getElementById('booking-modal').classList.add('open');
}

function closeModal() { 
    document.getElementById('booking-modal').classList.remove('open'); 
    document.getElementById('booking-form').reset(); 
}

function submitBooking(e) { 
    e.preventDefault(); 
    closeModal(); 
    showToast("Appointment Confirmed Successfully!", "fa-calendar-check", "var(--primary)"); 
}

// ==========================================================================
// 8. EMERGENCY SOS DISPATCHER
// ==========================================================================
let sosTimeout1, sosTimeout2;

function triggerEmergency() {
    document.getElementById('emergency-tracker').classList.add('open');
    document.getElementById('step-1').classList.add('active'); 
    document.getElementById('step-2').classList.remove('active'); 
    document.getElementById('step-3').classList.remove('active');
    document.getElementById('amb-marker').classList.remove('driving');
    
    document.getElementById('gps-coords').innerText = "Acquiring Satellites..."; 
    document.getElementById('gps-eta').innerText = "Calculating...";
    
    setTimeout(() => {
        document.getElementById('gps-coords').innerText = "Wanadongri, MH (GPS Auth)";
        document.getElementById('step-2').classList.add('active');
        document.getElementById('amb-marker').classList.add('driving');
        document.getElementById('gps-eta').innerText = "7 mins"; 
        showToast("Ambulance Dispatched!", "fa-truck-fast", "var(--accent-red)");
        
        sosTimeout2 = setTimeout(() => {
            document.getElementById('step-3').classList.add('active');
            document.getElementById('gps-eta').innerText = "2 mins (Approaching)"; 
            document.getElementById('gps-eta').style.color = "var(--success-green)";
        }, 3000);
    }, 1500);
}

function closeTracker() { 
    clearTimeout(sosTimeout1); 
    clearTimeout(sosTimeout2); 
    document.getElementById('emergency-tracker').classList.remove('open'); 
    showToast("Emergency Call Cancelled", "fa-circle-xmark", "#64748b"); 
}