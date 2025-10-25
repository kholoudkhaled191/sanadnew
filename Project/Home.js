const translations = {
    en: {
        chat_button: "Chat",},
    ar: {
        chat_button: "المحادثة",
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
        el.textContent = translations[lang][key];
    });

    
    document.querySelectorAll("[data-placeholder]").forEach(el => {
        const key = el.getAttribute("data-placeholder");
        el.placeholder = translations[lang][key];
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem("language")) {
        localStorage.setItem("language", "en");
    }
    updateTexts();
});        