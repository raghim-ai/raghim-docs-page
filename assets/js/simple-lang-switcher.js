// English and French are separate pages (/page.html and /fr/page.html); this links the two.
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.nav-menu');
    if (!menu) return;
    const current = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    const file = location.pathname.split('/').pop() || '';
    const box = document.createElement('div');
    box.className = 'language-switcher';
    [['en', '/'], ['fr', '/fr/']].forEach(([lang, root]) => {
        const a = document.createElement('a');
        a.href = root + file + location.hash;
        a.hreflang = lang;
        a.textContent = lang.toUpperCase();
        a.setAttribute('aria-current', String(lang === current));
        box.appendChild(a);
    });
    menu.appendChild(box);
});
