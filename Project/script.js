// --- وظائف إظهار وإخفاء النماذج ---
function showLogin() {
    document.getElementById('welcomePage').classList.add('hidden');
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('signupPage').classList.add('hidden');
}

function showSignup() {
    document.getElementById('welcomePage').classList.add('hidden');
    document.getElementById('signupPage').classList.remove('hidden');
    document.getElementById('loginPage').classList.add('hidden');
}

function showWelcome() {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('signupPage').classList.add('hidden');
    document.getElementById('welcomePage').classList.remove('hidden');
}

// --- ربط النماذج بالـ API ---

// 1. ربط نموذج تسجيل الدخول (Login)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData.entries());
        
        // ======> التعديل الأول هنا <======
        const apiUrl = 'https://86abbadeba12.ngrok-free.app/api/login';

        console.log('Sending login data:', data );

        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || 'فشل تسجيل الدخول'); });
            }
            return response.json();
        })
        .then(data => {
            console.log('Login Success:', data);
            alert('تم تسجيل الدخول بنجاح!');
            window.location.href = 'Products.html'; 
        })
        .catch(error => {
            console.error('Login Error:', error);
            alert(error.message);
        });
    });
}

// 2. ربط نموذج إنشاء حساب (Sign Up)
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(signupForm);
        const data = Object.fromEntries(formData.entries());

        // ======> التعديل الثاني هنا <======
        const apiUrl = 'https://86abbadeba12.ngrok-free.app/api/register';

        if (data.password !== data.confirmPassword ) {
            alert('كلمتا المرور غير متطابقتين!');
            return;
        }
        delete data.confirmPassword;

        console.log('Sending register data:', data);

        fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw new Error(err.message || 'فشل التسجيل'); });
            }
            return response.json();
        })
        .then(data => {
            console.log('Register Success:', data);
            alert('تم إنشاء الحساب بنجاح! يرجى تسجيل الدخول.');
            showLogin();
        })
        .catch(error => {
            console.error('Register Error:', error);
            alert(error.message);
        });
    });
}


// --- وظائف الترجمة (تبقى كما هي) ---
const translations = {
    en: {
        chat_button: "Chat",
        welcome_title: "Welcome to Sanad",
        welcome_subtitle: "Your health support platform",
        login_button: "Login",
        signup_button: "Sign Up",
        login_title: "Welcome",
        login_subtitle: "Sign in to continue your journey",
        login_email: "Enter email",
        login_password: "Password",
        signup_title: "Create Account",
        signup_subtitle: "Join Sanad and start your journey",
        signup_fullname: "Full Name",
        signup_email: "Email",
        signup_password: "Password",
        signup_confirm_password: "Confirm Password"
    },
    ar: {
        chat_button: "محادثة",
        welcome_title: "مرحبًا بك في سند",
        welcome_subtitle: "منصتك لدعم صحتك",
        login_button: "تسجيل الدخول",
        signup_button: "إنشاء حساب",
        login_title: "مرحبًا",
        login_subtitle: "سجّل الدخول لمتابعة رحلتك",
        login_email: "أدخل البريد الإلكتروني",
        login_password: "كلمة المرور",
        signup_title: "إنشاء حساب",
        signup_subtitle: "انضم إلى سند وابدأ رحلتك",
        signup_fullname: "الاسم الكامل",
        signup_email: "البريد الإلكتروني",
        signup_password: "كلمة المرور",
        signup_confirm_password: "تأكيد كلمة المرور"
    }
};

function setLanguage(lang) {
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    updateTexts();
}

function updateTexts() {
    const lang = localStorage.getItem("language") || "en";

    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-placeholder]").forEach(el => {
        const key = el.getAttribute("data-placeholder");
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("language") || "en";
    setLanguage(savedLang);
});
