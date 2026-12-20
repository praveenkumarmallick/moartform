/* =========================================================
   MOARTFORM — Construction Page Script
   Renders the top 4 projects from the shared MOARTFORM_PROJECTS
   data into the featured construction projects grid.
   ========================================================= */

(function () {
    'use strict';

    const PROJECTS = window.MOARTFORM_PROJECTS || [];

    function categoryLabel(category) {
        const cats = window.MOARTFORM_CATEGORIES || [];
        const found = cats.find(c => c.key === category);
        return found ? found.label : category || 'Project';
    }

    function firstImageFor(project) {
        if (!project) return '';
        if (Array.isArray(project.images) && project.images.length > 0) return project.images[0];
        if (project.img) return project.img;
        return '';
    }

    function renderConstructionProjects() {
        const container = document.getElementById('constructionProjectsGrid');
        if (!container || !Array.isArray(PROJECTS)) return;

        const featured = PROJECTS.slice(0, 4);

        container.innerHTML = featured.map(project => {
            const label = categoryLabel(project.category);
            const imageAlt = project.title + ' — ' + label + ' project in ' + project.location;

            return `
                <div class="pconstr-card reveal in">
                    <img src="${firstImageFor(project)}" alt="${imageAlt}" loading="lazy" decoding="async">
                    <div class="pconstr-info">
                        <h4>${project.title}</h4>
                        <div class="loc">${project.location}</div>
                        <a href="projects.html" class="view-link">View Project →</a>
                    </div>
                </div>`;
        }).join('');
    }

    function init() {
        renderConstructionProjects();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();