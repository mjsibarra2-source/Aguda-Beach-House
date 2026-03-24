const STORAGE_KEY = "site-lang";

const languageConfig = {
    pt: {
        label: "PT",
        flag: "img/flag-pt.png",
        alt: "Português"
    },
    en: {
        label: "EN",
        flag: "img/flag-en.png",
        alt: "English"
    },
    es: {
        label: "ES",
        flag: "img/flag-es.png",
        alt: "Español"
    }
};

// aplicar traduções
function applyTranslations(lang) {
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");

        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // traduzir atributos alt
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
        const key = el.getAttribute("data-i18n-alt");

        if (translations[lang] && translations[lang][key]) {
            el.setAttribute("alt", translations[lang][key]);
        }
    });
}

// atualizar botão do idioma atual
function updateLanguageButton(lang) {
    const labelEl = document.getElementById("currentLanguageLabel");
    const flagEl = document.getElementById("currentLanguageFlag");

    if (!languageConfig[lang])
        return;

    if (labelEl) {
        labelEl.textContent = languageConfig[lang].label;
    }

    if (flagEl) {
        flagEl.setAttribute("src", languageConfig[lang].flag);
        flagEl.setAttribute("alt", languageConfig[lang].alt);
    }
}

// definir idioma
function setLanguage(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations(lang);
    updateLanguageButton(lang);
}

// detectar idioma inicial
function initLanguage() {
    const savedLang = localStorage.getItem(STORAGE_KEY) || "pt";
    applyTranslations(savedLang);
    updateLanguageButton(savedLang);
}

// eventos do dropdown
function setupLanguageSwitcher() {
    const items = document.querySelectorAll("[data-lang]");

    items.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();

            const lang = this.getAttribute("data-lang");
            setLanguage(lang);
        });
    });
}

// iniciar tudo
document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    setupLanguageSwitcher();
});