// ==========================================================================
// 1. MULTI-LANGUAGE DICTIONARY FOR HOMEPAGE
// ==========================================================================
const translations = {
    en: {
        navFindDoctors: "Find Doctors", navScanner: "Smart Scanner", navAiTriage: "AI Triage", navVault: "Vault", navDashboard: "Dashboard",
        heroBadge: "#1 Healthcare Platform in India", heroTitle: "Advanced Healthcare,<br><span class='text-gradient'>Made Accessible.</span>",
        heroSub: "Consult top-tier specialists, track your medical history securely, and get AI-driven health insights instantly.",
        trust1: "WHO Compliant", trust2: "4.9/5 Patient Rating", trust3: "Verified Indian Doctors",
        filterTitle: "Filters", specialtyPlaceholder: "Specialty (e.g., Cardiology)", locationPlaceholder: "Location (e.g., Nagpur)", searchBtn: "Search Specialists",
        scannerSub: "Point your camera or upload an image of a prescription/pill. Our AI extracts the details instantly.",
        camStarting: "Starting Camera...", scanBtn: "Capture & Scan", uploadBtn: "Upload Image", resetBtn: "Reset",
        aiSub: "Describe how you are feeling, and our AI will recommend the right specialist.", aiGreeting: "Hello! I am CURA AI. Please describe your symptoms.", aiPlaceholder: "Describe your symptoms here...", aiAnalyze: "Analyze",
        recordsTitle: "Official Health Records Vault", uploadRecBtn: "Upload", vaultInfo: "Records are encrypted and synced with Indian Govt. ABDM registries.",
        dashName: "Student Patient", dashLoc: "Nagpur, Maharashtra", lblAge: "Age", lblBlood: "Blood", lblWeight: "Weight", editProfile: "Edit Profile",
        fitTitle: "Fitness & Nutrition", fit1: "Daily Protein Intake", fit2: "Current Routine Focus", fit3: "Digital Screen Time", dashApt: "Upcoming Appointments", joinCall: "Join Call",
        footDesc: "Revolutionizing digital healthcare with transparency, speed, and AI-driven insights across Maharashtra.",
        footPat: "Patients", footComp: "Company", sosBtn: "SOS Tracker",
        trackerTitle: "Emergency Dispatch", step1: "Locating...", step2: "Dispatched", step3: "Arriving", lblLoc: "Loc:", cancelCall: "Cancel Call",
        bookAptTitle: "Confirm Appointment", lblDate: "Select Date:", lblTime: "Select Time:", confirmBtn: "Confirm Booking",
        noDoctors: "No specialists found matching your criteria.", bookAptBtn: "Book Appointment"
    },
    hi: {
        navFindDoctors: "डॉक्टर खोजें", navScanner: "स्मार्ट स्कैनर", navAiTriage: "AI जांच", navVault: "वॉल्ट", navDashboard: "डैशबोर्ड",
        heroBadge: "भारत का #1 हेल्थकेयर प्लेटफॉर्म", heroTitle: "उन्नत स्वास्थ्य सेवा,<br><span class='text-gradient'>अब सुलभ।</span>",
        heroSub: "शीर्ष विशेषज्ञों से परामर्श लें, अपना चिकित्सा इतिहास ट्रैक करें, और AI स्वास्थ्य अंतर्दृष्टि प्राप्त करें।",
        trust1: "WHO प्रमाणित", trust2: "4.9/5 मरीज रेटिंग", trust3: "सत्यापित भारतीय डॉक्टर",
        filterTitle: "फ़िल्टर", specialtyPlaceholder: "विशेषज्ञता (जैसे, कार्डियोलॉजी)", locationPlaceholder: "स्थान (जैसे, नागपुर)", searchBtn: "विशेषज्ञ खोजें",
        scannerSub: "अपने डिवाइस के कैमरे को नुस्खे या गोली पर इंगित करें। हमारा AI तुरंत विवरण निकालेगा।",
        camStarting: "कैमरा शुरू हो रहा है...", scanBtn: "स्कैन करें", uploadBtn: "छवि अपलोड करें", resetBtn: "रीसेट करें",
        aiSub: "बताएं कि आप कैसा महसूस कर रहे हैं, AI सही विशेषज्ञ की सिफारिश करेगा।", aiGreeting: "नमस्ते! मैं CURA AI हूँ। कृपया अपने लक्षणों का वर्णन करें।", aiPlaceholder: "यहाँ अपने लक्षण लिखें...", aiAnalyze: "विश्लेषण करें",
        recordsTitle: "आधिकारिक स्वास्थ्य रिकॉर्ड वॉल्ट", uploadRecBtn: "अपलोड", vaultInfo: "रिकॉर्ड एन्क्रिप्टेड हैं और भारत सरकार के ABDM के साथ सिंक किए गए हैं।",
        dashName: "छात्र मरीज", dashLoc: "नागपुर, महाराष्ट्र", lblAge: "आयु", lblBlood: "रक्त", lblWeight: "वजन", editProfile: "प्रोफ़ाइल संपादित करें",
        fitTitle: "फिटनेस और पोषण", fit1: "दैनिक प्रोटीन", fit2: "वर्तमान रूटीन फोकस", fit3: "डिजिटल स्क्रीन टाइम", dashApt: "आगामी अपॉइंटमेंट", joinCall: "कॉल से जुड़ें",
        footDesc: "पारदर्शिता, गति और AI अंतर्दृष्टि के साथ डिजिटल स्वास्थ्य सेवा में क्रांति।",
        footPat: "मरीज", footComp: "कंपनी", sosBtn: "SOS ट्रैकर",
        trackerTitle: "आपातकालीन प्रेषण", step1: "स्थान खोज...", step2: "भेजी गई", step3: "पहुँच रही है", lblLoc: "स्थान:", cancelCall: "कॉल रद्द करें",
        bookAptTitle: "अपॉइंटमेंट पक्की करें", lblDate: "तारीख चुनें:", lblTime: "समय चुनें:", confirmBtn: "पक्की करें",
        noDoctors: "आपके मानदंडों से मेल खाने वाले कोई डॉक्टर नहीं मिले।", bookAptBtn: "अपॉइंटमेंट बुक करें"
    },
    mr: {
        navFindDoctors: "डॉक्टर शोधा", navScanner: "स्मार्ट स्कॅनर", navAiTriage: "AI तपासणी", navVault: "वॉल्ट", navDashboard: "डॅशबोर्ड",
        heroBadge: "भारतातील #1 हेल्थकेअर प्लॅटफॉर्म", heroTitle: "प्रगत आरोग्य सेवा,<br><span class='text-gradient'>आता सुलभ.</span>",
        heroSub: "उत्कृष्ट तज्ञांचा सल्ला घ्या, तुमचा वैद्यकीय इतिहास ट्रॅक करा आणि AI आरोग्य अंतर्दृष्टी मिळवा.",
        trust1: "WHO प्रमाणित", trust2: "4.9/5 रुग्ण रेटिंग", trust3: "सत्यापित भारतीय डॉक्टर",
        filterTitle: "फिल्टर", specialtyPlaceholder: "विशेषज्ञता", locationPlaceholder: "स्थान (उदा. नागपूर)", searchBtn: "तज्ञ शोधा",
        scannerSub: "तुमच्या डिव्हाइसचा कॅमेरा प्रिस्क्रिप्शनवर किंवा गोळीवर दाखवा. आमचे AI त्वरित तपशील काढेल.",
        camStarting: "कॅमेरा सुरू होत आहे...", scanBtn: "स्कॅन करा", uploadBtn: "प्रतिमा अपलोड करा", resetBtn: "रीसेट करा",
        aiSub: "तुम्हाला कसे वाटत आहे ते सांगा, AI योग्य तज्ञाची शिफारस करेल.", aiGreeting: "नमस्कार! मी CURA AI आहे. कृपया तुमच्या लक्षणांचे वर्णन करा.", aiPlaceholder: "तुमची लक्षणे येथे लिहा...", aiAnalyze: "विश्लेषण करा",
        recordsTitle: "अधिकृत आरोग्य रेकॉर्ड वॉल्ट", uploadRecBtn: "अपलोड", vaultInfo: "रेकॉर्ड कूटबद्ध केलेले आहेत आणि भारत सरकारच्या ABDM शी सिंक केलेले आहेत.",
        dashName: "विद्यार्थी रुग्ण", dashLoc: "नागपूर, महाराष्ट्र", lblAge: "वय", lblBlood: "रक्त", lblWeight: "वजन", editProfile: "प्रोफाइल संपादित करा",
        fitTitle: "फिटनेस आणि पोषण", fit1: "दैनिक प्रोटीन", fit2: "सध्याचे रुटीन फोकस", fit3: "डिजिटल स्क्रीन वेळ", dashApt: "आगामी अपॉइंटमेंट", joinCall: "कॉलमध्ये सामील व्हा",
        footDesc: "पारदर्शकता, वेग आणि AI अंतर्दृष्टीसह डिजिटल आरोग्यसेवेत क्रांती.",
        footPat: "रुग्ण", footComp: "कंपनी", sosBtn: "SOS ट्रॅकर",
        trackerTitle: "आणीबाणी प्रेषण", step1: "स्थान शोध...", step2: "पाठवली", step3: "पोहोचत आहे", lblLoc: "स्थान:", cancelCall: "कॉल रद्द करा",
        bookAptTitle: "अपॉइंटमेंट निश्चित करा", lblDate: "तारीख निवडा:", lblTime: "वेळ निवडा:", confirmBtn: "निश्चित करा",
        noDoctors: "तुमच्या निकषांशी जुळणारे डॉक्टर आढळले नाहीत.", bookAptBtn: "अपॉइंटमेंट बुक करा"
    }
};

let currentLang = 'en';

// ==========================================================================
// 2. INDIAN DOCTORS & HEALTH DATA
// ==========================================================================
const mockDoctors = [
    { id: 1, name: "Dr. Anirudh Sharma", specialty: "Cardiologist", location: "Nagpur, MH", rating: 4.9, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80" },
    { id: 2, name: "Dr. Priya Deshmukh", specialty: "Orthopedic Surgeon", location: "Wanadongri, MH", rating: 4.8, img: "https://www.shutterstock.com/image-photo/closeup-lady-doctor-folding-arms-260nw-2453086223.jpg" },
    { id: 3, name: "Dr. Siddharth Kale", specialty: "Neurologist", location: "Mumbai, MH", rating: 4.9, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80" },
    { id: 4, name: "Dr. Neha Patil", specialty: "General Physician", location: "Pune, MH", rating: 4.7, img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80" },
    { id: 5, name: "Dr. Rohan Iyer", specialty: "Sports Medicine", location: "Nagpur, MH", rating: 4.6, img: "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=150&q=80" }
];

const mockRecords = [
    { id: "MH-2026-991A", title: "Govt. COVID-19 Certificate", date: "Jan 15, 2026", type: "Immunization", notes: "Fully vaccinated. Verified by MoHFW." },
    { id: "LAB-8821-XYZ", title: "Complete Blood Count (CBC)", date: "August 2, 2026", type: "Lab Pathology", notes: "All parameters normal. Hemoglobin 14.2 g/dL." },
    { id: "RAD-4439-QWE", title: "Orthopedic MRI Scan", date: "May 10, 2026", type: "Radiology", notes: "Mild L4-L5 disc bulge. Verified by Dr. Deshmukh." }
];

const specialtiesList = [...new Set(mockDoctors.map(d => d.specialty))];
const locationsList = [...new Set(mockDoctors.map(d => d.location))];

// ==========================================================================
// 3. CORE UTILITIES & THEME/LANG
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 🔴 1. AUTH GUARD: Check if user is logged in
    const activeUser = localStorage.getItem('cura-active-user');
    
    // If nobody is logged in, redirect to login page immediately
    if (!activeUser) {
        window.location.href = 'auth.html';
        return; // Stop the rest of the script from running
    }

    // 🔴 2. FETCH LOGGED-IN USER FROM DATABASE
    // Update the dashboard with the user's real name
    const profileName = document.querySelector('.profile-card h2');
    if (profileName) {
        profileName.innerText = activeUser;
    }

    // 🔴 3. FETCH SAVED LANGUAGE
    const savedLang = localStorage.getItem('cura-lang') || 'en';
    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = savedLang;
    changeLanguage(savedLang);
    
    renderRecords();
    
    // 🔴 4. LOAD THEME
    if(localStorage.getItem('cura-theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
});

// 🔴 5. LOGOUT FUNCTION
function logout() {
    // Remove the user from the active session
    localStorage.removeItem('cura-active-user');
    // Redirect back to login
    window.location.href = 'auth.html';
}

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('cura-theme', 'light');
        btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('cura-theme', 'dark');
        btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('cura-lang', lang); // Save it so it syncs across pages
    const t = translations[lang];
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = t[key];
            } else {
                el.innerHTML = t[key];
            }
        }
    });
    // Re-render components that have dynamic text
    filterDoctors();
}

function showToast(message, icon = "fa-check-circle", color = "#10b981") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderLeft = `4px solid ${color}`;
    toast.innerHTML = `<i class="fa-solid ${icon}" style="color: ${color}; font-size: 1.2rem;"></i> <span style="color:var(--text-main);">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function switchTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`${tabId}-section`).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if(btnElement) btnElement.classList.add('active');
    
    document.getElementById('hero-header').style.display = tabId === 'search' ? 'flex' : 'none';
    if (tabId === 'scanner') startCamera(); else stopCamera();
}

// ==========================================================================
// 4. SEARCH & AUTO-SUGGEST
// ==========================================================================
function showSuggestions(type) {
    const inputVal = document.getElementById(`filter-${type}`).value.toLowerCase();
    const suggestBox = document.getElementById(`suggest-${type}`);
    suggestBox.innerHTML = '';
    if (!inputVal) return suggestBox.classList.remove('active');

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
                filterDoctors();
            };
            suggestBox.appendChild(div);
        });
    } else {
        suggestBox.classList.remove('active');
    }
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.input-wrapper')) {
        document.querySelectorAll('.suggestions-box').forEach(box => box.classList.remove('active'));
    }
});

function renderDoctors(doctorsToRender) {
    const container = document.getElementById('doctors-container');
    container.innerHTML = ''; 
    const t = translations[currentLang];
    
    if (doctorsToRender.length === 0) return container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">${t.noDoctors}</p>`;

    doctorsToRender.forEach(doc => {
        container.innerHTML += `
            <div class="doctor-card">
                <img src="${doc.img}" class="doc-img" alt="${doc.name}">
                <h3>${doc.name}</h3>
                <p class="spec">${doc.specialty}</p>
                <p class="loc"><i class="fa-solid fa-location-dot"></i> ${doc.location}</p>
                <p class="rating"><i class="fa-solid fa-star"></i> ${doc.rating} / 5.0</p><br>
                <button class="primary-btn" style="width:100%" onclick="openModal('${doc.name}', '${doc.specialty}', '${doc.img}')">${t.bookAptBtn}</button>
            </div>`;
    });
}

function filterDoctors() {
    const spec = document.getElementById('filter-specialty').value.toLowerCase();
    const loc = document.getElementById('filter-location').value.toLowerCase();
    renderDoctors(mockDoctors.filter(d => d.specialty.toLowerCase().includes(spec) && d.location.toLowerCase().includes(loc)));
}

// ==========================================================================
// 5. SMART SCANNER (CAMERA)
// ==========================================================================
let currentStream = null;

async function startCamera() {
    const video = document.getElementById('camera-feed');
    const fallbackMsg = document.getElementById('camera-fallback-msg');
    resetScanner();
    
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            video.srcObject = stream;
            currentStream = stream;
            fallbackMsg.style.display = 'none';
            video.style.display = 'block';
            await video.play();
        } catch (err) {
            fallbackMsg.innerHTML = '<i class="fa-solid fa-video-slash"></i><br>Camera denied.<br><span style="font-size:0.85rem">Use the Upload button below.</span>';
        }
    }
}

function stopCamera() {
    if (currentStream) { currentStream.getTracks().forEach(t => t.stop()); currentStream = null; }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('camera-feed').style.display = 'none';
            const preview = document.getElementById('upload-preview');
            preview.src = e.target.result;
            preview.style.display = 'block';
            document.getElementById('camera-fallback-msg').style.display = 'none';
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
    
    if (video.style.display !== 'none' && currentStream) {
        canvas.width = video.videoWidth || 640; canvas.height = video.videoHeight || 480;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        video.style.display = 'none'; canvas.style.display = 'block';
    }
    
    laser.classList.add('active');
    document.getElementById('btn-scan-rx').style.display = 'none';
    document.getElementById('btn-upload').style.display = 'none';
    resultsDiv.classList.add('hidden');

    setTimeout(() => {
        laser.classList.remove('active');
        document.getElementById('btn-retake').style.display = 'inline-flex';
        resultsDiv.classList.remove('hidden');
        resultsDiv.innerHTML = `
            <div style="font-weight: 800; font-size: 1.3rem; margin-bottom: 1.2rem; color:var(--primary)"><i class="fa-solid fa-microchip"></i> AI Extraction Complete</div>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px;">
                <li style="background: var(--bg-card); padding: 12px; border-radius: 8px; border: 1px solid var(--border-subtle); display:flex; justify-content:space-between;"><strong>Detected:</strong> <span style="color:var(--text-main)">Amoxicillin 500mg</span></li>
                <li style="background: var(--bg-card); padding: 12px; border-radius: 8px; border: 1px solid var(--border-subtle); display:flex; justify-content:space-between;"><strong>Analysis:</strong> <span style="color:var(--success-green); font-weight:700;">Valid Prescription.</span></li>
            </ul>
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
    document.getElementById('image-upload').value = ""; 
}

// ==========================================================================
// 6. AI SYMPTOM CHECKER
// ==========================================================================
function analyzeSymptoms() {
    const inputField = document.getElementById('ai-input');
    const text = inputField.value.trim().toLowerCase();
    if (!text) return;

    const chatBox = document.getElementById('ai-chat-box');
    chatBox.innerHTML += `<div class="ai-msg sent"><div class="msg-content">${text}</div></div>`;
    inputField.value = ''; chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        let reply = "Based on your symptoms, I recommend a <strong>General Physician</strong>.";
        if(text.includes("back") || text.includes("bone")) reply = "I recommend booking an appointment with an <strong>Orthopedic Surgeon</strong> like Dr. Deshmukh.";
        if(text.includes("heart") || text.includes("chest")) reply = "Please consult a <strong>Cardiologist</strong> immediately.";
        
        chatBox.innerHTML += `
            <div class="ai-msg received">
                <div class="ai-avatar"><i class="fa-solid fa-robot"></i></div>
                <div class="msg-content">${reply} <br><br> <button class="outline-btn" style="padding: 0.3rem 1rem; font-size:0.85rem; margin-top:10px;" onclick="switchTab('search', document.querySelectorAll('.nav-btn')[0])">Find Specialist</button></div>
            </div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1200);
}

// ==========================================================================
// 7. OFFICIAL RECORDS
// ==========================================================================
function renderRecords() {
    const container = document.getElementById('records-list');
    container.innerHTML = '';
    mockRecords.forEach(rec => {
        container.innerHTML += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); margin-bottom: 1rem; background: var(--bg-card); border-left: 4px solid var(--primary); transition: var(--transition);">
                <div>
                    <div style="font-weight:700; color:var(--secondary); font-size:1.15rem;"><i class="fa-solid fa-file-waveform" style="color:var(--primary);"></i> ${rec.title}</div>
                    <div style="display:inline-block; background:var(--bg-body); color:var(--text-light); font-family:monospace; padding:2px 8px; border-radius:4px; font-size:0.8rem; margin-top:8px; border:1px solid var(--border-subtle);">ID: ${rec.id}</div>
                    <div style="color:var(--text-light); font-size:0.85rem; margin-top:8px; font-weight:600;">${rec.type} &nbsp;|&nbsp; ${rec.date}</div>
                </div>
                <button class="outline-btn" style="width:auto; color:var(--text-main); border-color:var(--border-subtle)"><i class="fa-solid fa-download"></i> PDF</button>
            </div>
        `;
    });
}

// ==========================================================================
// 8. BOOKING & SOS MODALS
// ==========================================================================
function openModal(name, spec, img) {
    document.getElementById('booking-doctor-preview').innerHTML = `<img src="${img}" style="width:50px; height:50px; border-radius:50%; object-fit:cover;"><div><h4 style="color:var(--secondary);">${name}</h4><p style="color:var(--text-light); font-size:0.85rem;">${spec}</p></div>`;
    document.getElementById('booking-modal').classList.add('open');
}
function closeModal() { document.getElementById('booking-modal').classList.remove('open'); document.getElementById('booking-form').reset(); }
function submitBooking(e) { e.preventDefault(); closeModal(); showToast("Appointment Confirmed!", "fa-calendar-check", "var(--primary)"); }

let sosTimeout1, sosTimeout2;
function triggerEmergency() {
    document.getElementById('emergency-tracker').classList.add('open');
    document.getElementById('step-1').classList.add('active'); document.getElementById('step-2').classList.remove('active'); document.getElementById('step-3').classList.remove('active');
    document.getElementById('amb-marker').classList.remove('driving');
    document.getElementById('gps-coords').innerText = "Acquiring Satellites..."; document.getElementById('gps-eta').innerText = "Calculating...";
    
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
function closeTracker() { clearTimeout(sosTimeout1); clearTimeout(sosTimeout2); document.getElementById('emergency-tracker').classList.remove('open'); showToast("Emergency Cancelled", "fa-circle-xmark", "#64748b"); }