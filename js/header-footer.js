/* =========================================================
   MOARTFORM — SHARED HEADER BEHAVIOR
   Load this once on every page (after the page's own scripts,
   or standalone) to make the mobile nav behave identically
   everywhere. Replaces the slightly different burger-toggle
   scripts that used to live inside each page.
   ========================================================= */
(function () {
    const burger = document.querySelector('.burger');
    const mainNav = document.querySelector('.main-nav');
    if (!burger || !mainNav) return;

    const closeNav = () => {
        mainNav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burger.classList.toggle('active', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeNav);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1100) closeNav();
    });
})();
