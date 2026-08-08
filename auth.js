// ==========================================================================
// 1. MULTI-LANGUAGE DICTIONARY FOR AUTH PAGE
// ==========================================================================
const translations = {
    en: {
        bannerTitle: "Swasth Bharat,<br>Samriddh Bharat.",
        bannerSub: "Join India's most trusted digital healthcare network. Access top specialists, manage your ABDM-compliant health records, and get AI-driven triage.",
        trust1: "ABDM Compliant", trust2: "256-bit Encryption",
        madeIn: "Made with", inIndia: "in India",
        tabLogin: "Sign In", tabRegister: "Create Account",
        logTitle: "Welcome Back", logSub: "Sign in to access your dashboard and records.",
        lblMobileEmail: "Mobile Number", plcMobile: "+91 XXXXX XXXXX",
        lblPass: "Password / OTP", plcPass: "Enter password", forgotPass: "Get OTP via SMS?",
        btnSignIn: "Sign In", btnCreate: "Create Account",
        regTitle: "Join CURA", regSub: "Create a free account to manage your health digitally.",
        lblName: "Full Name (As per Aadhaar)", plcName: "e.g. Rahul Deshmukh",
        lblRegMobile: "Mobile Number", lblRegPass: "Create Password", plcRegPass: "Min. 8 characters",
        lblTerms: "I agree to the Terms of Service & ABDM Privacy Policy.",
        processing: "Processing...", success: "Success!"
    },
    hi: {
        bannerTitle: "स्वस्थ भारत,<br>समृद्ध भारत।",
        bannerSub: "भारत के सबसे भरोसेमंद हेल्थकेयर नेटवर्क से जुड़ें।",
        trust1: "ABDM प्रमाणित", trust2: "256-बिट एन्क्रिप्शन",
        madeIn: "भारत में", inIndia: "बनाया गया",
        tabLogin: "साइन इन", tabRegister: "खाता बनाएं",
        logTitle: "वापसी पर स्वागत है", logSub: "अपने डैशबोर्ड तक पहुंचने के लिए साइन इन करें।",
        lblMobileEmail: "मोबाइल नंबर", plcMobile: "+91 XXXXX XXXXX",
        lblPass: "पासवर्ड", plcPass: "पासवर्ड दर्ज करें", forgotPass: "OTP प्राप्त करें?",
        btnSignIn: "साइन इन", btnCreate: "खाता बनाएं",
        regTitle: "CURA से जुड़ें", regSub: "मुफ्त खाता बनाएं।",
        lblName: "पूरा नाम", plcName: "जैसे राहुल देशमुख",
        lblRegMobile: "मोबाइल नंबर", lblRegPass: "पासवर्ड बनाएं", plcRegPass: "न्यूनतम 8 वर्ण",
        lblTerms: "मैं नियमों से सहमत हूँ।",
        processing: "प्रोसेस हो रहा है...", success: "सफल!"
    },
    mr: {
        bannerTitle: "स्वस्थ भारत,<br>समृद्ध भारत.",
        bannerSub: "भारतातील सर्वात विश्वसनीय डिजिटल हेल्थकेअर नेटवर्कमध्ये सामील व्हा.",
        trust1: "ABDM प्रमाणित", trust2: "256-बिट एन्क्रिप्शन",
        madeIn: "भारतात", inIndia: "बनवले आहे",
        tabLogin: "साइन इन", tabRegister: "खाते तयार करा",
        logTitle: "पुन्हा स्वागत आहे", logSub: "डॅशबोर्डमध्ये प्रवेश करण्यासाठी साइन इन करा.",
        lblMobileEmail: "मोबाइल नंबर", plcMobile: "+91 XXXXX XXXXX",
        lblPass: "पासवर्ड", plcPass: "पासवर्ड प्रविष्ट करा", forgotPass: "OTP मिळवा?",
        btnSignIn: "साइन इन", btnCreate: "खाते तयार करा",
        regTitle: "CURA मध्ये सामील व्हा", regSub: "विनामूल्य खाते तयार करा.",
        lblName: "पूर्ण नाव", plcName: "उदा. राहुल देशमुख",
        lblRegMobile: "मोबाइल नंबर", lblRegPass: "पासवर्ड तयार करा", plcRegPass: "किमान 8 वर्ण",
        lblTerms: "मी अटींशी सहमत आहे.",
        processing: "प्रक्रिया करत आहे...", success: "यशस्वी!"
    }
};

let currentLang = 'en';

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem('cura-lang') || 'en';
    document.getElementById('lang-select').value = savedLang;
    changeLanguage(savedLang);
});

function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('cura-lang', lang);
    const t = translations[lang] || translations['en'];
    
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
}

function switchForm(formType) {
    document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${formType}`).classList.add('active');

    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    document.getElementById(`${formType}-form`).classList.add('active');
}

// ==========================================================================
// 2. LOCAL BROWSER DATABASE (localStorage)
// ==========================================================================
function handleAuth(event, type) {
    event.preventDefault(); 

    const submitBtn = document.getElementById(`submit-${type}`);
    const originalText = submitBtn.innerHTML;
    const t = translations[currentLang] || translations['en'];

    // UI Loading State
    submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${t.processing}`;
    submitBtn.style.opacity = '0.8';
    submitBtn.style.pointerEvents = 'none';

    // Fetch our "Database" from Local Storage (or create empty array if first time)
    let usersDB = JSON.parse(localStorage.getItem('cura-users-db')) || [];

    setTimeout(() => {
        let isSuccess = false;

        // --- REGISTER LOGIC ---
        if (type === 'register') {
            const form = document.getElementById('register-form');
            const inputs = form.querySelectorAll('input');
            const newName = inputs[0].value;
            const newPhone = inputs[1].value;
            const newPassword = inputs[2].value;

            // Check if phone already exists
            const userExists = usersDB.find(u => u.phone === newPhone);
            if (userExists) {
                alert("Account with this mobile number already exists! Please Sign In.");
            } else {
                // Save new user to database
                usersDB.push({ name: newName, phone: newPhone, password: newPassword });
                localStorage.setItem('cura-users-db', JSON.stringify(usersDB)); // Save to DB
                localStorage.setItem('cura-active-user', newName); // Log them in instantly
                isSuccess = true;
            }
        } 
        
        // --- LOGIN LOGIC ---
        else if (type === 'login') {
            const form = document.getElementById('login-form');
            const inputs = form.querySelectorAll('input');
            const loginPhone = inputs[0].value;
            const loginPassword = inputs[1].value;

            // Find user in database
            const user = usersDB.find(u => u.phone === loginPhone);

            if (!user) {
                alert("Account not found. Please create an account first.");
            } else if (user.password !== loginPassword) {
                alert("Incorrect password. Please try again.");
            } else {
                // Success!
                localStorage.setItem('cura-active-user', user.name); // Log them in
                isSuccess = true;
            }
        }

        // --- HANDLE SUCCESS / FAIL ---
        if (isSuccess) {
            submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> ${t.success}`;
            submitBtn.style.backgroundColor = '#10b981'; // Green
            
            // Redirect to the main app after 1 second
            setTimeout(() => {
                window.location.href = 'index.html'; 
            }, 1000);
        } else {
            // Reset button if failed
            submitBtn.innerHTML = originalText;
            submitBtn.style.opacity = '1';
            submitBtn.style.pointerEvents = 'auto';
        }

    }, 1500); // 1.5 second simulated processing time
}