/* =========================================================
   MOARTFORM — Shared Projects Data
   Single source of truth for all project data.
   This file is loaded on both the Projects page and Homepage.
   ========================================================= */

// Make projects data globally accessible
window.MOARTFORM_PROJECTS = [
    {
        id: 1,
        title: 'Classical Residency',
        category: 'residential',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/moartform_odisha',
        images: ["./images/Projects_Images/Sukanta Behera/View 1.png"],
        isConstructed: true
    },
    {
        id: 2,
        title: 'Hotel',
        category: 'hospitality',
        location: 'Puri, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DbyEhH6Eogh/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Banty Mahanty Hotel/View 2 Evening.png"],
        isConstructed: true
    },
    {
        id: 3,
        title: 'Residency',
        category: 'residential',
        location: 'Trinathbazaar, Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/',
        images: ["./images/Projects_Images/Deepak Das Trinath Bazar/Day View copy.png", "./images/Projects_Images/Deepak Das Trinath Bazar/Evening View copy.png"]
    },
    {
        id: 4,
        title: 'Shopping Mall',
        category: 'commercial',
        location: 'Jaydev Vihar, Bhubaneshwar, Odisha',
        instagramUrl: 'https://www.instagram.com/p/Dbvf8pjkii4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Deepak Rath Commercial/View copy 2.png"]
    },
    {
        id: 5,
        title: 'Office',
        category: 'commercial',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DbVtbVUklwJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Jitu Bhai Office/1 View 2 Night copy.png", "./images/Projects_Images/Jitu Bhai Office/2 View 1 Night copy.png"],
        isConstructed: true
    },
    {
        id: 6,
        title: 'Residency',
        category: 'residential',
        location: 'Bhubaneshwar, Odisha',
        instagramUrl: 'https://www.instagram.com/p/Db3MJbMEnxw/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Pramod Maharana/View 1 copy.png", "./images/Projects_Images/Pramod Maharana/View 2 copy.png"]
    },
    {
        id: 7,
        title: 'Residency',
        category: 'residential',
        location: 'Raghunathpur, Bhubaneshwar, Odisha',
        instagramUrl: 'https://www.instagram.com/p/Dbs5Vs3EiR5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Sambit Sahoo Raghunathpur/View 3.png", "./images/Projects_Images/Sambit Sahoo Raghunathpur/Terrace View 1 copy.png", "./images/Projects_Images/Sambit Sahoo Raghunathpur/Terrace View 2 copy.png"]
    },
    {
        id: 8,
        title: 'Commercial Complex',
        category: 'commercial',
        location: 'Bhubaneshwar, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DbBPt-WEgfu/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Manas Dhala/View 1.png", "./images/Projects_Images/Manas Dhala/View 2.png"],
        isConstructed: true
    },
    {
        id: 9,
        title: 'Mandap Interior',
        category: 'interior design',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DbYUXjFkk-x/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Sandeep Sahoo Mandap Interior/Ground Floor/View 1 copy.png", "./images/Projects_Images/Sandeep Sahoo Mandap Interior/Ground Floor/View 2 copy.png", "./images/Projects_Images/Sandeep Sahoo Mandap Interior/Ground Floor/View 3 copy.png", "./images/Projects_Images/Sandeep Sahoo Mandap Interior/Ground Floor/View 4 copy.png"]
    },
    {
        id: 10,
        title: 'Mandap Interior Bride Room',
        category: 'interior design',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DbbEK7QEqBA/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Sandeep Sahoo Mandap Interior/Bride Room/bride room view 1.png", "./images/Projects_Images/Sandeep Sahoo Mandap Interior/Bride Room/bride room view 2.png"]
    },
    {
        id: 11,
        title: 'Mandap Interior Groom Room',
        category: 'interior design',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/p/DblHTqSEm13/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
        images: ["./images/Projects_Images/Sandeep Sahoo Mandap Interior/Groom Room/View 1.png", "./images/Projects_Images/Sandeep Sahoo Mandap Interior/Groom Room/View 2.png"]
    },
    {
        id: 12,
        title: 'Mandap',
        category: 'interior design',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/moartform_odisha',
        images: ["./images/Projects_Images/"]
    },

    {
        id: 13,
        title: 'Community',
        category: 'residential',
        location: 'Cuttack, Odisha',
        instagramUrl: 'https://www.instagram.com/moartform_odisha',
        images: ["./images/Projects_Images/Yashoda Vihar Project/YV House Row.jpg"]
    },


];

// Category definitions
window.MOARTFORM_CATEGORIES = [
    { key: 'all', label: 'All' },
    { key: 'residential', label: 'Residential' },
    { key: 'commercial', label: 'Commercial' },
    { key: 'interior design', label: 'Interior Design' },
    { key: 'renovation', label: 'Renovation' },
    { key: 'institutional', label: 'Institutional' },
    { key: 'landscape', label: 'Landscape' },
    { key: 'hospitality', label: 'Hospitality' },
    { key: 'industrial & infrastructure', label: 'Industrial & Infrastructure' },
    { key: 'sports architecture', label: 'Sports Architecture' },
    { key: 'religious architecture', label: 'Religious Architecture' }
];

// Helper function to get category label
window.getMoartformCategoryLabel = function (categoryKey) {
    const found = window.MOARTFORM_CATEGORIES.find(c => c.key === categoryKey);
    return found ? found.label : categoryKey;
};

// Helper function to get project by ID
window.getMoartformProjectById = function (projectId) {
    return window.MOARTFORM_PROJECTS.find(p => p.id === projectId);
};

// Helper function to get first image of a project
window.getMoartformFirstImage = function (project) {
    if (!project) return '';
    if (Array.isArray(project.images) && project.images.length > 0) return project.images[0];
    if (project.img) return project.img;
    return '';
};

// Helper function to get all images of a project
window.getMoartformImages = function (project) {
    if (!project) return [];
    if (Array.isArray(project.images) && project.images.length > 0) return project.images;
    if (project.img) return [project.img];
    return [];
};

// Helper function to get the first N projects in the default portfolio order.
// Homepage and any other entry points should use this shared ordering.
window.getMoartformLatestProjects = function (count = 6) {
    return window.MOARTFORM_PROJECTS.slice(0, count);
};
