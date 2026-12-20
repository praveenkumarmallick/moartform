/* =========================================================
   MOARTFORM — Projects Page Script
   Vanilla JS only. No external libraries.

   Structure:
   1. PROJECTS data          -> single source of truth for cards
   2. CATEGORY definitions   -> labels shown on filter buttons
   3. Render functions       -> build filter bar + project grid
   4. Filtering logic        -> instant, animated, no reload
   5. Lightbox logic         -> open/close/nav, keyboard, focus
   6. Init                   -> wire everything up on DOMContentLoaded
   ========================================================= */

(function () {
    'use strict';

    /* ---------------------------------------------------------
       1. PROJECT DATA
       Projects data is now loaded from projects-data.js as the
       single source of truth. Both the Projects page and
       Homepage use this shared data via window.MOARTFORM_PROJECTS.
       
       To add a new project: add it to projects-data.js
       --------------------------------------------------------- */
    const PROJECTS = window.MOARTFORM_PROJECTS || [];
    const CATEGORIES = window.MOARTFORM_CATEGORIES || [];

    /* DOM references, resolved once the DOM is ready */
    let filterBar, grid, noResults;
    let lightbox, lbBackdrop, lbImg, lbCategory, lbTitle, lbLocation, lbInstagram, lbClose, lbPrev, lbNext;

    let activeCategory = 'all';
    let visibleProjects = PROJECTS.slice();  // projects matching current filter
    let currentLightboxIndex = 0;
    let currentImageIndex = 0;
    let lastFocusedElement = null;
    let viewerEventsBound = false;

    /* ---------------------------------------------------------
       3a. Build the filter bar, with a live count per category
       --------------------------------------------------------- */
    function renderFilters() {
        filterBar.innerHTML = CATEGORIES.map(cat => {
            const count = cat.key === 'all'
                ? PROJECTS.length
                : PROJECTS.filter(p => p.category === cat.key).length;

            return `
        <button
          class="filter-btn${cat.key === activeCategory ? ' active' : ''}"
          type="button"
          role="tab"
          aria-selected="${cat.key === activeCategory}"
          data-category="${cat.key}">
          ${cat.label} <span class="count">${count}</span>
        </button>`;
        }).join('');

        filterBar.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => setActiveCategory(btn.dataset.category));
        });
    }

    /* ---------------------------------------------------------
       3b. Build the project grid (all cards render once;
       filtering just shows/hides + animates them — this keeps
       performance smooth even with 100+ cards since we never
       rebuild the DOM on filter change).
       --------------------------------------------------------- */
    function renderGrid() {
        grid.innerHTML = PROJECTS.map((p, index) => `
      <article
        class="project-card"
        data-category="${p.category}"
        data-index="${index}"
        tabindex="0"
        role="button"
        aria-label="View ${p.title}, ${labelFor(p.category)} project in ${p.location}">
        <div class="card-media">
          <img
            src="${firstImageFor(p)}"
            alt="${p.title} — ${labelFor(p.category)} project in ${p.location}"
            loading="lazy"
            decoding="async">
        </div>
        <span class="card-badge">${labelFor(p.category)}</span>
        <div class="card-body">
          <h3>${p.title}</h3>
          <div class="loc">${p.location}</div>
          <span class="card-view">View Project →</span>
        </div>
      </article>
    `).join('');

        // Images have real src values at render time. This helper only preserves
        // the existing fade/shimmer behavior after the image resolves.
        grid.querySelectorAll('.card-media img').forEach(img => {
            const markLoaded = () => {
                img.classList.add('loaded');
                img.closest('.card-media')?.classList.add('loaded');
            };

            if (img.complete) {
                markLoaded();
            } else {
                img.addEventListener('load', markLoaded, { once: true });
                img.addEventListener('error', markLoaded, { once: true });
            }
        });

        const projectCards = grid.querySelectorAll('.project-card');

        // Entrance animation for cards scrolling into view.
        if ('IntersectionObserver' in window) {
            const cardObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            projectCards.forEach(card => cardObserver.observe(card));
        } else {
            projectCards.forEach(card => card.classList.add('is-visible'));
        }

        // Click / keyboard activation opens the lightbox
        projectCards.forEach(card => {
            card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(Number(card.dataset.index));
                }
            });
        });

        applyFilter();
    }

    function labelFor(key) {
        const found = CATEGORIES.find(c => c.key === key);
        return found ? found.label : key;
    }

    function imagesFor(project) {
        if (!project) return [];
        if (Array.isArray(project.images) && project.images.length > 0) return project.images;
        if (project.img) return [project.img];
        return [];
    }

    function firstImageFor(project) {
        return imagesFor(project)[0] || '';
    }

    /* ---------------------------------------------------------
       4. FILTERING — instant, no reload, fade/scale transition
       --------------------------------------------------------- */
    function setActiveCategory(category) {
        if (category === activeCategory) return;
        activeCategory = category;

        // update button active states
        filterBar.querySelectorAll('.filter-btn').forEach(btn => {
            const isActive = btn.dataset.category === category;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive);
        });

        applyFilter();
    }

    function applyFilter() {
        const cards = Array.from(grid.querySelectorAll('.project-card'));
        let matchCount = 0;

        cards.forEach(card => {
            const matches = activeCategory === 'all' || card.dataset.category === activeCategory;

            if (matches) {
                matchCount++;
                card.classList.remove('filtering-out');
                card.style.display = '';
            } else {
                // animate out, then hide from layout after the transition ends
                card.classList.add('filtering-out');
                window.setTimeout(() => {
                    if (card.classList.contains('filtering-out')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });

        visibleProjects = PROJECTS.filter(p => activeCategory === 'all' || p.category === activeCategory);

        const hasMatches = matchCount > 0;
        grid.hidden = !hasMatches;
        noResults.hidden = hasMatches;
    }

    /* ---------------------------------------------------------
       5. LIGHTBOX
       --------------------------------------------------------- */
    function openLightbox(indexInAllProjects) {
        const project = PROJECTS[indexInAllProjects];
        if (!project) return;

        // find this project's position within the currently visible set
        currentLightboxIndex = visibleProjects.findIndex(p => p.id === project.id);
        if (currentLightboxIndex === -1) currentLightboxIndex = 0;
        currentImageIndex = 0;

        lastFocusedElement = document.activeElement;
        updateLightboxContent();

        lightbox.hidden = false;
        // allow the browser to paint [hidden] removal before animating opacity
        requestAnimationFrame(() => lightbox.classList.add('is-open'));

        document.body.style.overflow = 'hidden'; // prevent background scroll
        lbClose.focus();

        document.addEventListener('keydown', handleLightboxKeydown);
    }

    // Resolve and bind the single viewer lazily. This makes the shared API
    // safe for any page and removes dependence on DOMContentLoaded timing.
    function initialiseViewer() {
        lightbox = document.getElementById('lightbox');
        lbBackdrop = document.getElementById('lightboxBackdrop');
        lbImg = document.getElementById('lightboxImg');
        lbCategory = document.getElementById('lbCategory');
        lbTitle = document.getElementById('lbTitle');
        lbLocation = document.getElementById('lbLocation');
        lbInstagram = document.getElementById('lbInstagram');
        lbClose = document.getElementById('lbClose');
        lbPrev = document.getElementById('lbPrev');
        lbNext = document.getElementById('lbNext');

        if (!lightbox || !lbImg || !lbCategory || !lbTitle || !lbLocation || !lbInstagram || !lbClose || !lbPrev || !lbNext) return false;
        if (viewerEventsBound) return true;

        lbClose.addEventListener('click', closeLightbox);
        lbPrev.addEventListener('click', showPrev);
        lbNext.addEventListener('click', showNext);
        lbBackdrop?.addEventListener('click', closeLightbox);
        viewerEventsBound = true;
        return true;
    }

    function updateLightboxContent() {
        const project = visibleProjects[currentLightboxIndex];
        if (!project) return;
        lbCategory.textContent = labelFor(project.category);
        lbTitle.textContent = project.title;
        lbLocation.textContent = project.location;
        const hasInstagramPost = Boolean(project.instagramUrl);
        lbInstagram.hidden = !hasInstagramPost;
        if (hasInstagramPost) {
            lbInstagram.href = project.instagramUrl;
            lbInstagram.setAttribute('aria-label', `View ${project.title} on Instagram`);
        } else {
            lbInstagram.removeAttribute('href');
        }

        const projectImages = imagesFor(project);
        const hasMultipleImages = projectImages.length > 1;
        currentImageIndex = normalizeImageIndex(currentImageIndex, projectImages.length);

        lbImg.src = projectImages[currentImageIndex] || '';
        lbImg.alt = project.title + ' - image ' + (currentImageIndex + 1) + ' of ' + projectImages.length;
        lbPrev.hidden = !hasMultipleImages;
        lbNext.hidden = !hasMultipleImages;
        lbPrev.disabled = !hasMultipleImages;
        lbNext.disabled = !hasMultipleImages;
    }

    // Reusable entry point for cards outside the Projects page. It resolves the
    // source record by its existing ID and then uses this same lightbox state,
    // controls, animation, and close behaviour.
window.openMoartformProjectById = function (projectId, triggerElement) {
        const indexInAllProjects = PROJECTS.findIndex(project => String(project.id) === String(projectId));
        if (indexInAllProjects < 0 || !initialiseViewer()) return false;

        visibleProjects = PROJECTS.slice();
        activeCategory = 'all';
        if (triggerElement) triggerElement.focus({ preventScroll: true });
        openLightbox(indexInAllProjects);
        return true;
    };

    function showPrev() {
        const project = visibleProjects[currentLightboxIndex];
        const projectImages = imagesFor(project);
        if (projectImages.length <= 1) return;

        currentImageIndex = normalizeImageIndex(currentImageIndex - 1, projectImages.length);
        updateLightboxContent();
    }

    function showNext() {
        const project = visibleProjects[currentLightboxIndex];
        const projectImages = imagesFor(project);
        if (projectImages.length <= 1) return;

        currentImageIndex = normalizeImageIndex(currentImageIndex + 1, projectImages.length);
        updateLightboxContent();
    }

    function normalizeImageIndex(index, total) {
        if (total <= 0) return 0;
        return (index + total) % total;
    }

    function closeLightbox() {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleLightboxKeydown);

        // wait for the fade/scale transition to finish before hiding + returning focus
        window.setTimeout(() => {
            lightbox.hidden = true;
            if (lastFocusedElement) lastFocusedElement.focus();
        }, 320);
    }

    function handleLightboxKeydown(e) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    }

    /* ---------------------------------------------------------
       6. INIT
       --------------------------------------------------------- */
    function init() {
        filterBar = document.getElementById('filterBar');
        grid = document.getElementById('projectsGrid');
        noResults = document.getElementById('noResults');

        if (!initialiseViewer()) return;

        // The viewer markup is shared with the homepage. Only projects.html
        // contains a filter bar and grid to render.
        if (filterBar && grid && noResults) {
            renderFilters();
            renderGrid();
        }

    }

    document.addEventListener('DOMContentLoaded', init);
})();
