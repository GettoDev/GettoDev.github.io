// Global language switching script
(function () {
    var VALID_LANGS = ['en', 'es'];

    function getSavedLang() {
        try {
            var param = new URLSearchParams(window.location.search).get('lang');
            if (param && VALID_LANGS.indexOf(param) !== -1) return param;
            var saved = localStorage.getItem('language');
            if (saved && VALID_LANGS.indexOf(saved) !== -1) return saved;
        } catch (e) { }
        return 'en';
    }

    function setLanguage(lang) {
        if (VALID_LANGS.indexOf(lang) === -1) return;

        try {
            localStorage.setItem('language', lang);
        } catch (e) { }

        document.documentElement.lang = lang;

        // Update all elements with data-en and data-es attributes
        document.querySelectorAll('[data-en][data-es]').forEach(function (element) {
            var newContent = element.getAttribute('data-' + lang);
            if (newContent === null) return;

            if (element.tagName === 'META') {
                element.setAttribute('content', newContent);
            } else if (element.tagName === 'TITLE') {
                element.textContent = newContent;
            } else if (newContent.indexOf('<') !== -1) {
                element.innerHTML = newContent;
            } else {
                element.textContent = newContent;
            }
        });

        // Mark active language buttons
        document.querySelectorAll('button[onclick*="setLanguage"]').forEach(function (btn) {
            var btnLang = btn.getAttribute('onclick').match(/setLanguage\('?(\w+)'?\)/);
            var isActive = btnLang && btnLang[1] === lang;
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            btn.classList.toggle('ring-2', isActive);
            btn.classList.toggle('ring-accent', isActive);
        });

        // Keep canonical/self URL consistent with the active language
        var canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            var base = canonical.href.split('?')[0];
            canonical.href = lang === 'es' ? base + '?lang=es' : base;
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        setLanguage(getSavedLang());
    });

    window.setLanguage = setLanguage;
})();
