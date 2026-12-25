// Migrated from services.html; existing content and CSS classes preserved.
import SiteInteractions from "../SiteInteractions";
export default function ServicesContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/services.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/page-hero.css"} precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "ProfessionalService", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com/services", "logo": "https://www.moartform.com/images/Logo%2003%20copy.png", "image": "https://www.moartform.com/images/og-services.jpg", "description": "Architecture, Interior Design, Landscape Design, Construction, Renovation and Project Consultancy Services in Bhubaneswar.", "telephone": "+91-9438813658", "email": "office@moartform.com", "priceRange": "$$", "address": {"@type": "PostalAddress", "streetAddress": "Plot No. 140, Kolathia, Khandagiri", "addressLocality": "Bhubaneswar", "addressRegion": "Odisha", "postalCode": "751019", "addressCountry": "IN"}, "areaServed": [{"@type": "City", "name": "Bhubaneswar"}, {"@type": "State", "name": "Odisha"}], "sameAs": ["https://www.facebook.com/MOARTFORM", "https://www.instagram.com/moartform_odisha"]}).replace(/</g, "\\u003c")}} />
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
                    <li><a href={"/services"} className={"active"}>Services</a></li>
                    <li><a href={"/projects"}>Projects</a></li>
                    <li><a href={"/about"}>About Us</a></li>
                    <li><a href={"/contact"}>Contact</a></li>
                </ul>
            </nav>
            <div className={"nav-cta"}>
                <a href={"/contact"} className={"btn btn-teal"}>Schedule Consultation →</a>
            </div>
            <button className={"burger"} type={"button"} aria-label={"Toggle navigation"} aria-expanded={"false"}>
                <span></span><span></span><span></span>
            </button>
        </div>
    </header>
<section className={"page-hero"}>
        <div className={"container page-hero-inner"}>
            <span className={"eyebrow"}>Our Services</span>
            <h1>Comprehensive Design &amp; Build Solutions</h1>
            <p>From the first sketch to the final handover, MOARTFORM brings architecture, interiors, planning, and
                construction together under one roof.</p>
            <a href={"/contact"} className={"btn btn-teal"}>Schedule Consultation →</a>
        </div>
    </section>
<section>
        <div className={"container"}>
            <div className={"center-head reveal in"}>
                <span className={"eyebrow"}>What We Offer</span>
                <h2 className={"title"}>Everything You Need, In One Place</h2>
                <p className={"lede"}>A single team to guide your project through every stage — design, technical
                    coordination, approvals, and build.</p>
            </div>
            <div className={"svc-grid"}>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M4 21V9l8-6 8 6v12M9 21v-6h6v6"}></path>
                        </svg></div>
                    <h4>Architecture Design</h4>
                    <p>Master planning, conceptual design, and construction drawings for homes and commercial spaces.
                    </p>
                    <a href={"#architecture"} className={"svc-link"}>Explore →</a>
                </div>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M3 15h18M6 15V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6M4 18h1M19 18h1"}></path>
                        </svg></div>
                    <h4>Interior Design</h4>
                    <p>Functional and elegant interior solutions tailored to how you actually live and work.</p>
                    <a href={"#interior"} className={"svc-link"}>Explore →</a>
                </div>

                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <circle cx={"8"} cy={"8"} r={"3"}></circle>
                            <circle cx={"17"} cy={"9"} r={"2.5"}></circle>
                            <path d={"M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14.5 14.5c2.5 0 5 1.8 5 5.5"}></path>
                        </svg></div>
                    <h4>Project Consultancy</h4>
                    <p>End-to-end project guidance, approvals, and expert consultation from start to finish.</p>
                    <a href={"/contact"} className={"svc-link"}>Explore →</a>
                </div>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M12 3c2 2.5 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5.5 4-8Z"}></path>
                            <path d={"M12 15v6"}></path>
                        </svg></div>
                    <h4>Landscape Design</h4>
                    <p>Outdoor spaces, gardens, and site planning that complement and elevate architecture.</p>
                    <a href={"/contact"} className={"svc-link"}>Explore →</a>
                </div>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M4 21V11l8-6 8 6v10M10 21v-6h4v6"}></path>
                        </svg></div>
                    <h4>Renovation &amp; Facade Design</h4>
                    <p>Modern transformation of existing structures, interiors, and building exteriors.</p>
                    <a href={"/contact"} className={"svc-link"}>Explore →</a>
                </div>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M3 21V9l8-6 8 6v12M9 21v-6h6v6"}></path>
                        </svg></div>
                    <h4>Construction</h4>
                    <p>High-quality, on-time construction delivery with strict safety and quality control.</p>
                    <a href={"/construction"} className={"svc-link"}>Explore →</a>
                </div>
                <div className={"service-card reveal in"}>
                    <div className={"service-icon-wrap"}><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M12 2l9 5-9 5-9-5 9-5zm0 8l9 5v7l-9 4-9-4v-7l9-5z"}></path>
                        </svg></div>
                    <h4>Turnkey Solutions</h4>
                    <p>End-to-end design and build delivery — we handle every detail from concept to handover.</p>
                    <a href={"/contact"} className={"svc-link"}>Explore →</a>
                </div>
            </div>
        </div>
    </section>
<section className={"bg-light"} style={{"paddingTop": "0", "paddingBottom": "0"}}>
        <div className={"container"}>

            <div className={"detail-block"} id={"architecture"}>
                <div className={"detail-img reveal in"}>
                    <img src={"/images/floor_plan_services_page.png"} alt={"Architecture design"} />
                </div>
                <div className={"detail-copy reveal in"}>
                    <span className={"eyebrow"}>01 — Architecture Design</span>
                    <h3>Structures Designed Around How You Live</h3>
                    <p className={"lede"}>Our architecture practice blends functional master planning with a strong design
                        language — every drawing balances aesthetics, structural integrity, and buildability from day
                        one.</p>
                    <ul className={"detail-list"}>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Concept &amp; master planning</li>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Construction drawings &amp; documentation</li>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Statutory approvals &amp; compliance</li>
                    </ul>
                    <a href={"/contact"} className={"btn btn-teal"}>Get Started →</a>
                </div>
            </div>

            <div className={"detail-block reverse"} id={"interior"}>
                <div className={"detail-img reveal in"}>
                    <img src={"/images/interior_for_service_page.jfif"} alt={"Interior design"} />
                </div>
                <div className={"detail-copy reveal in"}>
                    <span className={"eyebrow"}>02 — Interior Design</span>
                    <h3>Interiors That Feel As Good As They Look</h3>
                    <p className={"lede"}>From material palettes to custom furniture layouts, our interior team designs spaces
                        around comfort, light, and daily use — never trend for trend's sake.</p>
                    <ul className={"detail-list"}>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Space planning &amp; layout design</li>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Material, lighting &amp; furniture selection</li>
                        <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                                <path d={"M4 12l5 5L20 6"}></path>
                            </svg> Turnkey execution support</li>
                    </ul>
                    <a href={"/contact"} className={"btn btn-teal"}>Get Started →</a>
                </div>
            </div>

        </div>
    </section>
<section className={"bg-navy section-tight"}>
        <div className={"container"}>
            <span className={"eyebrow"}>Why Choose Us</span>
            <h2 className={"title"} style={{"marginBottom": "40px"}}>Design Expertise You Can Rely On</h2>
            <div className={"why-grid"}>
                <div className={"why-item reveal in"}>
                    <div className={"why-icon"}><svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                            <path d={"M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5Z"}></path>
                        </svg></div>
                    <div>
                        <h4>Design Philosophy</h4>
                        <p>Architecture that balances beauty, function, and sustainability.</p>
                    </div>
                </div>
                <div className={"why-item reveal in"}>
                    <div className={"why-icon"}><svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                            <rect x={"7"} y={"2"} width={"10"} height={"20"} rx={"2"}></rect>
                            <path d={"M11 18h2"}></path>
                        </svg></div>
                    <div>
                        <h4>Technical Expertise</h4>
                        <p>Precise planning, innovative solutions, and flawless execution.</p>
                    </div>
                </div>
                <div className={"why-item reveal in"}>
                    <div className={"why-icon"}><svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                            <circle cx={"9"} cy={"8"} r={"3"}></circle>
                            <circle cx={"17"} cy={"9"} r={"2.4"}></circle>
                            <path d={"M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"}></path>
                        </svg></div>
                    <div>
                        <h4>Client-Centric Approach</h4>
                        <p>Transparent communication and complete support through every phase.</p>
                    </div>
                </div>
                <div className={"why-item reveal in"}>
                    <div className={"why-icon"}><svg width={"22"} height={"22"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                            <path d={"M9 18h6M10 22h4M12 2a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 2Z"}></path>
                        </svg></div>
                    <div>
                        <h4>Innovation</h4>
                        <p>Modern ideas and cutting-edge technology for contemporary lifestyles.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
<section className={"bg-light"}>
        <div className={"container"}>
            <div className={"center-head reveal in"}>
                <span className={"eyebrow"}>Our Process</span>
                <h2 className={"title"}>From Concept to Creation</h2>
            </div>
            <div className={"process-track"}>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>01</div>
                    <h4>Discovery</h4>
                    <p>Understanding your vision, needs, and aspirations.</p>
                </div>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>02</div>
                    <h4>Concept Design</h4>
                    <p>Creative exploration and conceptual planning.</p>
                </div>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>03</div>
                    <h4>Development</h4>
                    <p>Detailed drawings, technical planning and approvals.</p>
                </div>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>04</div>
                    <h4>Technical Development</h4>
                    <p>Detailed drawings, design coordination, and execution planning.</p>
                </div>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>05</div>
                    <h4>Execution Support</h4>
                    <p>On-site guidance, coordination and quality control.</p>
                </div>
                <div className={"process-step reveal in"}>
                    <div className={"process-num"}>06</div>
                    <h4>Completion</h4>
                    <p>Delivering exceptional spaces that inspire living.</p>
                </div>
            </div>
        </div>
    </section>
<section className={"cta-band"}>
        <div className={"container cta-inner"}>
            <div>
                <h3>Let's Build Something Extraordinary</h3>
                <p>Whether you're planning a dream home, office, or commercial project, our team is ready to bring your
                    vision to life.</p>
            </div>
            <div className={"cta-btns"}>
                <a href={"/contact"} className={"btn btn-white"}>Start Your Project →</a>
                <a href={"/contact"} className={"btn btn-outline-white"} style={{"borderColor": "#fff"}}>Contact Us →</a>
            </div>
        </div>
    </section>
<footer>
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
                        <li><a href={"/construction"}>Construction</a></li>
                        <li><a href={"/services"}>Services</a></li>
                        <li><a href={"/#projects"}>Projects</a></li>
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
                    <div className={"contact-line"}>Plot No. 140, Kolathia, Khandagiri, Bhubaneshwar, 751019</div>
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
                <div>© 2026 MOARTFORM Consultant Pvt. Ltd. All Rights Reserved.</div>
                <div><a href={"#"}>Privacy Policy</a><a href={"#"}>Terms &amp; Conditions</a></div>
            </div>
        </div>
    </footer>


    <SiteInteractions page="services" />
  </>;
}
