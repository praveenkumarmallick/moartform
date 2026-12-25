// Migrated from projects.html; existing content and CSS classes preserved.
import Portfolio from "../Portfolio";
import SiteInteractions from "../SiteInteractions";
export default function ProjectsContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/projects.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/project-viewer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/page-hero.css"} precedence="moartform" />
    <link rel="stylesheet" href="/css/portfolio-enhancements.css" precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Architecture & Interior Design Projects", "description": "Portfolio of residential, commercial, and institutional projects by Moartform Consultant Pvt. Ltd. in Bhubaneswar.", "url": "https://www.moartform.com/projects", "publisher": {"@type": "Organization", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com", "logo": {"@type": "ImageObject", "url": "https://www.moartform.com/images/Logo%2003%20copy.png"}}, "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.moartform.com/"}, {"@type": "ListItem", "position": 2, "name": "Projects", "item": "https://www.moartform.com/projects"}]}}).replace(/</g, "\\u003c")}} />

<header>
        <div className={"container nav-wrap"}>
            <a href={"/"} className={"brand"}>
                <span className={"brand-logo-badge"}>
                    <img src={"/images/Logo 03 copy.png"} alt={"MOARTFORM"} />
                </span>
            </a>
            <nav className={"main-nav"}>
                <ul>
                    <li><a href={"/"}>Home</a></li>
                    <li><a href={"/construction"}>Construction</a></li>
                    <li><a href={"/services"}>Services</a></li>
                    <li><a href={"/projects"} className={"active"}>Projects</a></li>
                    <li><a href={"/about"}>About Us</a></li>
                    <li><a href={"/contact"}>Contact</a></li>
                </ul>
            </nav>
            <div className={"nav-cta"}>
                <a href={"/contact"} className={"btn btn-teal"}>Schedule Consultation â</a>
            </div>
            <button className={"burger"} type={"button"} aria-label={"Toggle navigation"} aria-expanded={"false"}>
                <span></span><span></span><span></span>
            </button>
        </div>
    </header>

<section className={"page-hero"}>
        <div className={"container page-hero-inner"}>
            <span className={"eyebrow"}>Our Projects</span>
            <h1>Spaces We've Brought to Life</h1>
            <p>A portfolio of residential, commercial, interior, renovation, institutional, and landscape projects â
                each designed with the same care as the first.</p>
        </div>
    </section>

<section className={"projects-section"}>
        <div className={"container"}>

            <div className={"section-head"}>
                <span className={"eyebrow"}>Our Portfolio</span>
                <h2 className={"title"}>Explore Our Work</h2>
                <p className={"lede"}>Filter by category to browse the kind of project you have in mind.</p>
            </div>

            
            <Portfolio projects={projects} mode="portfolio" />

            
            

            
            

        </div>
    </section>

<section className={"cta-band"}>
        <div className={"container cta-inner"}>
            <div>
                <h3>Have a Project in Mind?</h3>
                <p>Let's talk through your vision and turn it into your next favorite space.</p>
            </div>
            <div className={"cta-btns"}>
                <a href={"/contact"} className={"btn btn-white"}>Start Your Project â</a>
                <a href={"/contact"} className={"btn btn-outline-white"}>Contact Us â</a>
            </div>
        </div>
    </section>

<footer className={"site-footer"}>
        <div className={"container"}>
            <div className={"footer-grid"}>
                <div className={"footer-brand"}>
                    <div className={"brand"}>
                        <span className={"brand-logo-badge"}>
                            <img src={"/images/Logo-footer-copy.png"} alt={"MOARTFORM"} />
                        </span>
                    </div>
                    <p>We create timeless architectural experiences through thoughtful design, technical precision, and
                        innovative solutions.</p>
                    <div className={"social-row"}>
                        <a href={"https://www.facebook.com/MOARTFORM"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Facebook"}><i className={"fa-brands fa-facebook-f"}></i></a>
                        <a href={"https://www.linkedin.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}><i className={"fa-brands fa-linkedin-in"}></i></a>
                        <a href={"https://www.instagram.com/moartform_odisha"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}><i className={"fa-brands fa-instagram"}></i></a>
                        <a href={"https://www.pinterest.com/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Pinterest"}><i className={"fa-brands fa-pinterest-p"}></i></a>
                        <a href={"https://www.youtube.com/@moartform"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"YouTube"}><i className={"fa-brands fa-youtube"}></i></a>
                    </div>
                </div>
                <div>
                    <h5>Quick Links</h5>
                    <ul>
                        <li><a href={"/"}>Home</a></li>
                        <li><a href={"/"}>Construction</a></li>
                        <li><a href={"/services"}>Services</a></li>
                        <li><a href={"/projects"}>Projects</a></li>
                        <li><a href={"/about"}>About Us</a></li>
                        <li><a href={"/contact"}>Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h5>Services</h5>
                    <ul>
                        <li><a href={"/services#architecture"}>Architecture Design</a></li>
                        <li><a href={"/services#interior"}>Interior Design</a></li>
                        <li><a href={"/contact"}>Turnkey Solutions</a></li>
                        <li><a href={"/contact"}>Project Consultancy</a></li>
                        <li><a href={"/contact"}>Landscape Design</a></li>
                        <li><a href={"/construction"}>Construction</a></li>
                        <li><a href={"/contact"}>Renovation &amp; Facade Design</a></li>
                    </ul>
                </div>
                <div>
                    <h5>Contact Us</h5>
                    <div className={"contact-line"}>Plot no. 140, Kolathia, Khandagiri, <br />Bhubaneswar, Odisha 751019</div>
                    <div className={"contact-line"}>+91 94388 13658<br />+91 99389 43464</div>
                    <div className={"contact-line"}>office@moartform.com</div>
                    <div className={"contact-line"}>moartformconsultant@gmail.com</div>
                </div>
                <div>
                    <h5>Working Hours</h5>
                    <div className={"contact-line"}>Monday - Saturday<br />10:30 AM - 7:30 PM</div>
                    <div className={"contact-line"}>Sunday<br />Closed</div>
                </div>
            </div>
            <div className={"footer-bottom"}>
                <div>Â© 2026 MOARTFORM Consultant Pvt. Ltd. All Rights Reserved.</div>
                <div><a href={"#"}>Privacy Policy</a><a href={"#"}>Terms &amp; Conditions</a></div>
            </div>
        </div>
    </footer>





    <SiteInteractions page="projects" />
  </>;
}
