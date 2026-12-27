// Raghim AI Enterprise Documentation JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                    if (index === 1) bar.style.opacity = '0';
                    if (index === 2) bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const bars = navToggle.querySelectorAll('.bar');
                    bars.forEach(bar => {
                        bar.style.transform = 'none';
                        bar.style.opacity = '1';
                    });
                }
            }
        });
    });

    // Active navigation highlighting
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Sidebar TOC active highlighting for docs pages.
    function updateActiveToc() {
        const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
        if (!tocLinks.length) return;
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const scrollPos = window.scrollY + 160;
        let activeId = null;
        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) activeId = section.id;
        });
        tocLinks.forEach(link => {
            const isActive = activeId && link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('active', Boolean(isActive));
        });
    }

    // Throttled scroll event for performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            updateActiveNav();
            updateActiveToc();
        }, 10);
    });
    updateActiveToc();

    // Copy code functionality (for future API examples)
    function addCopyButtons() {
        const codeBlocks = document.querySelectorAll('pre code');
        codeBlocks.forEach(block => {
            const copyButton = document.createElement('button');
            copyButton.textContent = 'Copy';
            copyButton.className = 'copy-btn';
            copyButton.style.cssText = `
                position: absolute;
                top: 0.5rem;
                right: 0.5rem;
                background: var(--primary-color);
                color: white;
                border: none;
                padding: 0.25rem 0.5rem;
                border-radius: 0.25rem;
                font-size: 0.75rem;
                cursor: pointer;
                opacity: 0;
                transition: opacity 0.2s ease;
            `;
            
            const pre = block.parentElement;
            pre.style.position = 'relative';
            pre.appendChild(copyButton);
            
            pre.addEventListener('mouseenter', () => {
                copyButton.style.opacity = '1';
            });
            
            pre.addEventListener('mouseleave', () => {
                copyButton.style.opacity = '0';
            });
            
            copyButton.addEventListener('click', () => {
                navigator.clipboard.writeText(block.textContent).then(() => {
                    copyButton.textContent = 'Copied!';
                    setTimeout(() => {
                        copyButton.textContent = 'Copy';
                    }, 2000);
                });
            });
        });
    }

    // Initialize copy buttons
    addCopyButtons();


    // Theme toggle (for future dark mode implementation)
    function initializeThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', function() {
                document.body.classList.toggle('dark-theme');
                const isDark = document.body.classList.contains('dark-theme');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            });

            // Load saved theme
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme === 'dark') {
                document.body.classList.add('dark-theme');
            }
        }
    }

    // Initialize theme toggle
    initializeThemeToggle();

    // Performance monitoring
    function logPerformanceMetrics() {
        if ('performance' in window) {
            window.addEventListener('load', function() {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
                }, 0);
            });
        }
    }

    // Initialize performance monitoring
    logPerformanceMetrics();

    // Error handling
    window.addEventListener('error', function(e) {
        console.error('JavaScript Error:', e.error);
        // Could send error reports to analytics service
    });

    // Accessibility improvements
    function improveAccessibility() {
        // Add skip to content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', function() {
            this.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', function() {
            this.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    // Initialize accessibility improvements
    improveAccessibility();

    // Print functionality
    function initializePrint() {
        const printButton = document.getElementById('print-button');
        if (printButton) {
            printButton.addEventListener('click', function() {
                window.print();
            });
        }
    }

    // Initialize print functionality
    initializePrint();

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        }
        
        // Ctrl/Cmd + K for search (future implementation)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });

    // Lazy loading for images
    function initializeLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Initialize lazy loading
    initializeLazyLoading();

    // Console welcome message
    console.log('%cRaghim AI Enterprise Agent Platform', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cDocumentation v2.0.1', 'color: #64748b; font-size: 12px;');
    console.log('%cBuilt with ❤️ for enterprise AI solutions', 'color: #10b981; font-size: 12px;');
});







// Download buttons: point at the newest release listed on downloads.raghim.com.
// The href in the HTML is the fallback when latest.json can't be read.
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('[data-latest-download]');
    if (!links.length) return;
    fetch('https://downloads.raghim.com/enterprise/latest.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (rel) {
            if (!rel || !rel.url) return;
            links.forEach(function (a) {
                a.href = rel.url;
                a.textContent = 'Download raghim-enterprise-' + rel.version + '.zip';
            });
            document.querySelectorAll('[data-latest-sha256]').forEach(function (el) {
                el.textContent = 'SHA-256: ' + rel.sha256;
            });
        })
        .catch(function () {});
});

// Docs layout: section sidebar on the left, "On this page" on the right (a bar on small screens),
// and a copy of the commands beside the text on very wide screens. Built from what each page already has.
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('nav-menu');
    const UI = document.documentElement.lang === 'fr'
        ? { 'ui.on_this_page': 'Sur cette page', 'ui.commands': 'Commandes de cette page', 'ui.also': 'Aussi utile', 'ui.search': 'Rechercher' }
        : {};
    function el(tag, cls, key, text) {
        text = UI[key] || text;
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text) e.textContent = text;
        return e;
    }
    function openSearch() {
        const box = document.getElementById('doc-search');
        if (menu) menu.classList.add('active');
        if (box) box.focus();
    }
    const toggle = document.getElementById('nav-toggle');
    if (toggle) {
        const btn = el('button', 'search-btn');
        btn.type = 'button';
        btn.setAttribute('aria-label', UI['ui.search'] || 'Search');
        btn.dataset.openSearch = '';
        toggle.before(btn);
    }
    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-open-search]')) { e.stopPropagation(); openSearch(); }
    });
    const box = document.getElementById('doc-search');
    if (box && UI['ui.search']) box.placeholder = UI['ui.search'];
    const homeBox = document.querySelector('.home-search');
    if (homeBox && UI['ui.search']) homeBox.placeholder = 'Rechercher dans la documentation';

    const main = document.querySelector('main');
    if (!main || main.classList.contains('home') || !main.querySelector('.page-header')) return;

    const shell = el('div', 'docs-shell');
    const side = el('aside', 'docs-side');
    const article = el('div', 'docs-article');
    const right = el('aside', 'docs-toc');
    while (main.firstChild) article.appendChild(main.firstChild);
    shell.append(side, article, right);
    main.appendChild(shell);

    const group = document.querySelector('.nav-menu .nav-group.active');
    if (group) {
        side.appendChild(el('h4', '', '', group.querySelector('button').textContent));
        group.querySelectorAll('.nav-sub a').forEach(a => side.appendChild(a.cloneNode(true)));
        side.appendChild(el('h4', '', 'ui.also', 'Also useful'));
    }
    const sec = document.querySelector('.nav-menu > a[href="security-guide.html"]');
    if (sec) { const a = sec.cloneNode(true); a.className = sec.classList.contains('active') ? 'active' : ''; side.appendChild(a); }

    // Contents: reuse the page's own list, otherwise build one from its headings
    let toc = article.querySelector('.toc');
    if (toc) {
        const holder = toc.closest('.sidebar');
        if (holder) holder.remove();
    } else {
        toc = el('ul', 'toc');
        article.querySelectorAll('h2').forEach((h, i) => {
            const host = h.closest('[id]');
            if (!host || host === main || host.querySelector('h2') !== h) h.id = h.id || 'section-' + (i + 1);
            const a = el('a', '', '', h.textContent);
            a.href = '#' + (h.id || host.id);
            const li = el('li');
            li.appendChild(a);
            toc.appendChild(li);
        });
    }
    if (toc.children.length) {
        right.append(el('h4', '', 'ui.on_this_page', 'On this page'), toc);
        const bar = el('details', 'docs-bar');
        bar.append(el('summary', '', 'ui.on_this_page', 'On this page'), toc.cloneNode(true));
        bar.addEventListener('click', e => { if (e.target.closest('a')) bar.open = false; });
        article.prepend(bar);
    }

    // Phones show each table row as a block, so later cells need their column name
    article.querySelectorAll('table').forEach(table => {
        const names = Array.from(table.querySelectorAll('th'), th => th.textContent.trim());
        table.querySelectorAll('tr').forEach(row => {
            Array.from(row.children).forEach((cell, i) => { if (cell.tagName === 'TD') cell.dataset.label = names[i] || ''; });
        });
    });

    const blocks = article.querySelectorAll('pre');
    if (blocks.length) {
        const pane = el('aside', 'docs-pane');
        pane.appendChild(el('h4', '', 'ui.commands', 'Commands on this page'));
        blocks.forEach(p => pane.appendChild(p.cloneNode(true)));
        shell.insertBefore(pane, right);
        shell.classList.add('has-pane');
    }
});
