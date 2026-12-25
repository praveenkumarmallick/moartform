// Migrated from index.html; existing content and CSS classes preserved.
import Portfolio from "../Portfolio";
import SiteInteractions from "../SiteInteractions";
export default function IndexContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/home.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/project-viewer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href="/css/portfolio-enhancements.css" precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify([{"@context": "https://schema.org", "@type": "WebSite", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com/", "potentialAction": {"@type": "SearchAction", "target": "https://www.moartform.com/search?q={search_term_string}", "query-input": "required name=search_term_string"}}, {"@context": "https://schema.org", "@type": "Architect", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com/", "logo": "https://www.moartform.com/images/Logo%2003%20copy.png", "image": "https://www.moartform.com/images/og-image.jpg", "description": "Moartform Consultant Pvt. Ltd. is a premier architecture, interior design, and construction firm based in Bhubaneswar, serving all of Odisha.", "telephone": "+91-9438813658", "email": "office@moartform.com", "priceRange": "₹₹₹", "address": {"@type": "PostalAddress", "streetAddress": "Plot No. 140, Kolathia, Khandagiri", "addressLocality": "Bhubaneswar", "addressRegion": "Odisha", "postalCode": "751019", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 20.2534041, "longitude": 85.7829898}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "10:30", "closes": "19:30"}], "sameAs": ["https://www.facebook.com/MOARTFORM", "https://www.instagram.com/moartform_odisha"]}]).replace(/</g, "\\u003c")}} />
<a className={"skip-link"} href={"#main-content"}>Skip to main content</a>
<header>
        <div className={"container nav-wrap"}>
            <a href={"/"} className={"brand"}>
                <span className={"brand-logo-badge"}>
                    <img src={"/images/Logo 03 copy.png"} alt={"MOARTFORM"} />
                </span>
            </a>
            <nav className={"main-nav"} aria-label={"Main navigation"}>
                <ul>
                    <li><a href={"/"} className={"active"}>Home</a></li>
                    <li><a href={"/construction"}>Construction</a></li>
                    <li><a href={"/services"}>Services</a></li>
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
<main id={"main-content"}>
        <section className={"hero"} id={"home"} aria-label={"Hero section"}>
            <div className={"container hero-inner"}>
                <div className={"hero-copy reveal in"}>
                    <h1>Architecture. Design. Construction. All Under One Roof.</h1>
                    <div className={"hero-services"} aria-label={"Services offered"}><b>Architecture</b>  | 
                        <b>Interior
                            Design</b>  | 
                        <b>Planning</b>
                    </div>
                    <div className={"hero-tagline2"} aria-label={"Additional services"}><b>Turnkey Solutions</b>  | 
                        <b>Construction</b> | 
                        <b>Project Consultancy</b>
                    </div>
                    <div className={"hero-btns"}>
                        <a href={"/projects"} className={"btn btn-teal"} aria-label={"View our portfolio projects"}>View
                            Projects
                            →</a>
                        <a href={"/contact"} className={"btn btn-outline-white"} aria-label={"Schedule a consultation with our team"}>Schedule Consultation →</a>
                    </div>
                </div>
                <div className={"stat-card reveal in"}>
                    <div className={"stat-row"}>
                        <div className={"stat-icon"}>
                            <svg width={"30"} height={"30"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                                <path d={"M3 21h18M6 21V7l6-4 6 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01"}></path>
                            </svg>
                        </div>
                        <div>
                            <div className={"num"}>200+</div>
                            <div className={"lbl"}>Projects Delivered</div>
                        </div>
                    </div>
                    <div className={"stat-row"}>
                        <div className={"stat-icon"}>
                            <svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                                <circle cx={"12"} cy={"8"} r={"4"}></circle>
                                <path d={"M4 21c0-4 3.5-7 8-7s8 3 8 7"}></path>
                            </svg>
                        </div>
                        <div>
                            <div className={"num"}>10+</div>
                            <div className={"lbl"}>Years Experience</div>
                        </div>
                    </div>
                    <div className={"stat-row"}>
                        <div className={"stat-icon"}>
                            <svg width={"26"} height={"26"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                                <path d={"M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0V4Z"}></path>
                                <path d={"M6 5H3a3 3 0 0 0 3 4M18 5h3a3 3 0 0 1-3 4"}></path>
                            </svg>
                        </div>
                        <div>
                            <div className={"num"}>100%</div>
                            <div className={"lbl"}>Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        
        <section id={"projects"} aria-label={"Featured projects section"}>
            <div className={"container"}>
                <div className={"projects-head reveal in"}>
                    <div>
                        <span className={"eyebrow"}>Featured Projects</span>
                        <h2 className={"title"}>Our Recent Work</h2>
                    </div>
                    <a href={"/projects"} className={"view-all-projects"}>View All Projects <span aria-hidden={"true"}>→</span></a>
                </div>
                <Portfolio projects={projects} mode="home" />
            </div>
        </section>

        
        <section id={"about"}>
            <div className={"container about-grid"}>
                <div className={"about-img reveal in"}>
                    <img src={"/images/about-section-img.png"} alt={"Design team collaborating"} loading={"lazy"} />
                </div>
                <div className={"about-copy reveal in"}>
                    <span className={"eyebrow"}>About MoArtForm</span>
                    <h2 className={"title"}>Crafting Meaningful Architecture</h2>
                    <p className={"lede"}>At MOARTFORM Consultant Pvt. Ltd., we create timeless architectural experiences
                        through
                        thoughtful design, technical precision, and innovative solutions. From residential homes to
                        commercial developments, we transform ideas into remarkable spaces.</p>
                    <a href={"/about"} className={"learn-link"}>Learn More →</a>
                </div>
            </div>
        </section>

        
        <section className={"bg-light"} id={"services"}>
            <div className={"container"}>
                <div className={"section-head reveal in"}>
                    <span className={"eyebrow"}>Our Services</span>
                    <h2 className={"title"}>What We Offer</h2>
                </div>
                <div className={"services-grid"}>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M4 21V9l8-6 8 6v12M9 21v-6h6v6"}></path>
                        </svg>
                        <h4>Architecture Design</h4>
                        <p>Master planning, conceptual design, construction drawings.</p>
                    </div>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M3 15h18M6 15V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6M4 18h1M19 18h1"}></path>
                        </svg>
                        <h4>Interior Design</h4>
                        <p>Functional and elegant interior solutions tailored to you.</p>
                    </div>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 12h.01M15 12h.01"}></path>
                        </svg>
                        <h4>Construction</h4>
                        <p>Quality construction delivered with care, precision, and accountability.</p>
                    </div>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <circle cx={"8"} cy={"8"} r={"3"}></circle>
                            <circle cx={"17"} cy={"9"} r={"2.5"}></circle>
                            <path d={"M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14.5 14.5c2.5 0 5 1.8 5 5.5"}></path>
                        </svg>
                        <h4>Project Consultancy</h4>
                        <p>End-to-end project guidance and expert consultation.</p>
                    </div>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M12 3c2 2.5 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5.5 4-8Z"}></path>
                            <path d={"M12 15v6"}></path>
                        </svg>
                        <h4>Landscape Design</h4>
                        <p>Outdoor spaces that complement and elevate architecture.</p>
                    </div>
                    <div className={"service-card reveal in"}>
                        <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
                            <path d={"M4 21V11l8-6 8 6v10M10 21v-6h4v6"}></path>
                        </svg>
                        <h4>Renovation &amp; Facade Design</h4>
                        <p>Modern transformation of existing structures.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className={"bg-navy section-tight"}>
            <div className={"container"}>
                <span className={"eyebrow on-dark"}>Why Choose Us</span>
                <div className={"why-grid"} style={{"marginTop": "30px"}}>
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

        <section className={"bg-light"} id={"process"}>
            <div className={"container"}>
                <div className={"section-head reveal in"}>
                    <span className={"eyebrow"}>Our Process</span>
                    <h2 className={"title"}>From Concept to Creation</h2>
                </div>
                <div className={"process-track"}>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>01</div>
                        <h4>Discover</h4>
                        <p>We listen, understand your goals, lifestyle, budget, and project requirements.</p>
                    </div>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>02</div>
                        <h4>Design</h4>
                        <p>Creating innovative architectural and interior concepts tailored to your needs.</p>
                    </div>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>03</div>
                        <h4>Planning</h4>
                        <p>Technical drawings, approvals, engineering coordination, and execution planning.</p>
                    </div>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>04</div>
                        <h4>Technical Development</h4>
                        <p>Detailed coordination, design documentation, and execution-ready planning.</p>
                    </div>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>05</div>
                        <h4>Construction</h4>
                        <p>Precision execution with dedicated site supervision and uncompromising quality.</p>
                    </div>
                    <div className={"process-step reveal in"}>
                        <div className={"process-num"}>06</div>
                        <h4>Handover</h4>
                        <p>Delivering a finished space that's ready to inspire for years to come.</p>
                    </div>
                </div>
            </div>
        </section>

        <section className={"bg-navy"} style={{"padding": "0"}}>
            <div className={"testi-wrap"}>
                <div className={"testi-copy container reveal in"} style={{"paddingTop": "90px", "paddingBottom": "90px"}}>
                    <span className={"eyebrow on-dark"}>Testimonials</span>
                    <h2 className={"title"} style={{"marginBottom": "36px"}}>What Our Clients Say</h2>
                    <div className={"testi-carousel"} style={{"position": "relative"}}>
                        <div className={"testi-card active"}>
                            <div className={"quote-badge"}>”</div>
                            <div className={"stars"}>★★★★★</div>
                            <p>"MOARTFORM transformed our dream home into reality with exceptional attention to detail,
                                creativity, and professionalism. Their design sense and commitment are truly
                                outstanding."
                            </p>
                            <div className={"testi-name"}>Sukanta Behera</div>
                            <div className={"testi-loc"}>Cuttack</div>
                        </div>
                        <div className={"testi-card"}>
                            <div className={"quote-badge"}>”</div>
                            <div className={"stars"}>★★★★★</div>
                            <p>"Their team combined vision, practicality, and timely execution so smoothly that our
                                renovation felt effortless from start to finish. Every detail felt thoughtfully
                                considered."
                            </p>
                            <div className={"testi-name"}>Sarat Sahoo</div>
                            <div className={"testi-loc"}>Bhubaneshwar</div>
                        </div>
                        <div className={"testi-card"}>
                            <div className={"quote-badge"}>”</div>
                            <div className={"stars"}>★★★★★</div>
                            <p>"From conceptual sketches to final delivery, the communication was seamless. The result
                                was a
                                warm, functional office environment that truly reflected our brand."</p>
                            <div className={"testi-name"}>Sandeep Sahoo</div>
                            <div className={"testi-loc"}>Hyderabad</div>
                        </div>
                        <div className={"testi-arrows"}>
                            <button type={"button"} className={"testi-prev"} aria-label={"Previous"}>‹</button>
                            <button type={"button"} className={"testi-next"} aria-label={"Next"}>›</button>
                        </div>
                    </div>
                </div>
                <div className={"testi-img reveal in"}>
                    <img id={"testi-image"} src={"/images/Hero Section Img 2.png"} alt={"Modern living room interior"} loading={"lazy"} />
                </div>
            </div>
        </section>

        <section style={{"padding": "0"}}>
            <div className={"container"} style={{"padding": "56px 24px 20px"}}>
                <span className={"eyebrow"}>Design Showcase</span>
            </div>
            <div className={"showcase-strip"}>
                <img src={"/images/Hero Section Img 1.png"} alt={"Modern architecture showcase"} loading={"lazy"} />
                <img src={"/images/Hero Section Img 2.png"} alt={"Contemporary interior design showcase"} loading={"lazy"} />
                <img src={"/images/Hero Section Img 3.png"} alt={"Architectural project showcase"} loading={"lazy"} />
                <img src={"/images/Projects_Images/Sandeep Sahoo Mandap Interior/Ground Floor/View 1 copy.png"} alt={"Interior design showcase"} loading={"lazy"} />
                <img src={"/images/Projects_Images/Manas Dhala/View 1.png"} alt={"Residential project showcase"} loading={"lazy"} />
            </div>
        </section>

        <section className={"cta-band"} id={"contact-band"}>
            <div className={"container cta-inner"}>
                <div>
                    <h3>Let's Build Something Extraordinary</h3>
                    <p>Whether you're planning a dream home, office, or commercial project, our team is ready to bring
                        your
                        vision to life.</p>
                </div>
                <div className={"cta-btns"}>
                    <a href={"/contact"} className={"btn btn-white"}>Start Your Project →</a>
                    <a href={"/contact"} className={"btn btn-outline-white"} style={{"borderColor": "#fff"}}>Contact Us →</a>
                </div>
            </div>
        </section>
    </main>
<footer id={"contact"}>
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
                        <li><a href={"/contact"}>Project Consultancy</a></li>
                        <li><a href={"/contact"}>Landscape Design</a></li>
                        <li><a href={"/construction"}>Construction</a></li>
                        <li><a href={"/contact"}>Renovation &amp; Facade Design</a></li>
                    </ul>
                </div>
                <div>
                    <h5>Contact Us</h5>
                    <div className={"contact-line"}>Plot No. 140, Kolathia, Khandagiri, Bhubaneswar, Odisha, PIN - 751019
                    </div>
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





    <SiteInteractions page="index" />
  </>;
}
