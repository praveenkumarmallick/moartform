// Homepage behaviour: featured projects are a second entry point to the
// Projects page viewer. The shared data source and Project ID are never copied.
(function () {
    'use strict';

    const revealObserver = 'IntersectionObserver' in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: .15 })
        : null;

    function observeReveal(element) {
        if (revealObserver) revealObserver.observe(element);
        else element.classList.add('in');
    }

    function categoryLabel(category) {
        return window.getMoartformCategoryLabel?.(category) || category || 'Project';
    }

    function bindFeaturedProjectCard(card) {
        const openProject = event => {
            event?.preventDefault();
            if (typeof window.openMoartformProjectById === 'function') {
                const opened = window.openMoartformProjectById(card.dataset.projectId, card);
                if (opened) return;
            }

            // A failed lookup or missing viewer must never become a dead click.
            window.location.href = 'projects.html';
        };

        card.addEventListener('click', openProject);
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') openProject(event);
        });
        card.querySelector('.view-link')?.addEventListener('click', event => {
            event.stopPropagation();
            openProject(event);
        });
    }

    function renderFeaturedProjects() {
        const container = document.getElementById('homeProjectsGrid');
        const projects = window.MOARTFORM_PROJECTS;
        if (!container || !Array.isArray(projects)) return;

        // Use the default portfolio order from the shared project source.
        const latestProjects = window.getMoartformLatestProjects?.(8) || projects.slice(0, 8);
        container.innerHTML = latestProjects.map(project => {
            const images = window.getMoartformImages?.(project) || [];
            const label = categoryLabel(project.category);
            const imageAlt = `${project.title} — ${label} project in ${project.location}`;

            return `
                <article class="project-card reveal" data-project-id="${project.id}" tabindex="0" role="button"
                    aria-label="View ${project.title}, ${label} project in ${project.location}">
                    <div class="thumb"><img src="${images[0] || ''}" alt="${imageAlt}" loading="lazy" decoding="async"></div>
                    <div class="project-info">
                        <h4>${project.title}</h4>
                        <div class="loc">${project.location}</div>
                        <a href="projects.html" class="view-link">View Project <span aria-hidden="true">→</span></a>
                    </div>
                </article>`;
        }).join('');

        container.querySelectorAll('.project-card').forEach(card => {
            bindFeaturedProjectCard(card);
            observeReveal(card);
        });
    }

    function initTestimonials() {
        const cards = Array.from(document.querySelectorAll('.testi-card'));
        const image = document.getElementById('testi-image');
        const images = [
            'images/Hero Section Img 2.png',
            'images/',
            'images/View 1.png'
        ];
        let current = 0;

        function show(index) {
            current = (index + cards.length) % cards.length;
            cards.forEach((card, cardIndex) => card.classList.toggle('active', cardIndex === current));
            if (image) {
                image.src = images[current];
                image.alt = `Testimonial ${current + 1} interior view`;
            }
        }

        if (!cards.length) return;
        window.changeTestimonial = step => show(current + step);
        document.querySelector('.testi-prev')?.addEventListener('click', () => show(current - 1));
        document.querySelector('.testi-next')?.addEventListener('click', () => show(current + 1));
        show(0);
    }

    function init() {
        document.querySelectorAll('.reveal').forEach(element => {
            if (!element.closest('#homeProjectsGrid')) observeReveal(element);
        });
        renderFeaturedProjects();
        initTestimonials();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
