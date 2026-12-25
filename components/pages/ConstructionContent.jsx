// Migrated from construction.html; existing content and CSS classes preserved.
import Portfolio from "../Portfolio";
import SiteInteractions from "../SiteInteractions";
export default function ConstructionContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/construction.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href="/css/portfolio-enhancements.css" precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "GeneralContractor", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com", "logo": "https://www.moartform.com/images/Logo%2003%20copy.png", "image": "https://www.moartform.com/images/og-construction.jpg", "telephone": "+91-9438813658", "email": "office@moartform.com", "address": {"@type": "PostalAddress", "streetAddress": "Plot No. 140, Kolathia, Khandagiri", "addressLocality": "Bhubaneswar", "addressRegion": "Odisha", "postalCode": "751019", "addressCountry": "IN"}, "sameAs": ["https://www.facebook.com/MOARTFORM", "https://www.instagram.com/moartform_odisha"]}).replace(/</g, "\\u003c")}} />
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
          <li><a href={"/"}>Home</a></li>
          <li><a href={"/construction"} className={"active"}>Construction</a></li>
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
    <section className={"hero"}>
      <div className={"container hero-inner"}>
        <span className={"eyebrow"}>Construction</span>
        <h1>One Team. One Vision. Complete Design &amp; Construction.</h1>
        <p>From architectural planning and interior design to construction and project completion, MOARTFORM provides
          end-to-end
          solutions under one roof, ensuring quality, transparency, and excellence at every stage.
        </p>
        <div className={"hero-btns"}>
          <a href={"/projects"} className={"btn btn-teal"}>Our Projects →</a>
          <a href={"/contact"} className={"btn btn-outline-white"}>Schedule Consultation →</a>
        </div>
        <div className={"hero-features"}>
          <div className={"hf-item"}>
            <svg className={"hf-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
              <path d={"M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5Z"}></path>
            </svg>
            <div>
              <h5>Quality</h5>
              <p>Premium materials &amp; quality construction</p>
            </div>
          </div>
          <div className={"hf-item"}>
            <svg className={"hf-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
              <path d={"M4 4h6l2-2 2 2h6v4a10 10 0 0 1-10 14A10 10 0 0 1 4 8V4Z"}></path>
            </svg>
            <div>
              <h5>Safety First</h5>
              <p>Strict safety protocols on every site</p>
            </div>
          </div>
          <div className={"hf-item"}>
            <svg className={"hf-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
              <rect x={"3"} y={"4"} width={"18"} height={"17"} rx={"2"}></rect>
              <path d={"M3 9h18M8 2v4M16 2v4"}></path>
              <path d={"m9.5 14 1.8 1.8L15 12.2"}></path>
            </svg>
            <div>
              <h5>On-Time Delivery</h5>
              <p>Timely completion with transparent tracking</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id={"about-construction"}>
      <div className={"container about-grid"}>
        <div className={"about-img reveal in"}>
          <img src={"/images/Construction Hero Blank.png"} alt={"Construction site with crane"} />
        </div>
        <div className={"about-copy reveal in"}>
          <span className={"eyebrow"}>About Our Construction</span>
          <h2 className={"title"}>Building Spaces That Stand The Test Of Time</h2>
          <p className={"lede"}>At MOARTFORM Consultant Pvt. Ltd., construction is more than just building structures—it's
            about
            creating lasting value. We combine modern technology, skilled craftsmanship, and rigorous quality control to
            deliver projects that exceed expectations.</p>
          <div className={"mini-stats"}>
            <div className={"mini-stat"}>
              <svg className={"mini-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                <circle cx={"17"} cy={"9"} r={"2.4"}></circle>
                <path d={"M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"}></path>
              </svg>
              <h5>Expert Team</h5>
            </div>
            <div className={"mini-stat"}>
              <svg className={"mini-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                <path d={"M4 20V10l4-2v12M12 20V6l4-2v16M4 20h16"}></path>
              </svg>
              <h5>Advanced Technology</h5>
            </div>
            <div className={"mini-stat"}>
              <svg className={"mini-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                <path d={"m8.5 12.5 2.3 2.3L16 10"}></path>
              </svg>
              <h5>Quality Assurance</h5>
            </div>
            <div className={"mini-stat"}>
              <svg className={"mini-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                <path d={"M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5Z"}></path>
                <path d={"M9 12h6"}></path>
              </svg>
              <h5>Transparency &amp; Trust</h5>
            </div>
          </div>
          <a href={"/about"} className={"learn-link"}>Learn More →</a>
        </div>
      </div>
    </section>

    <section className={"bg-navy"} id={"construction-services"}>
      <div className={"container"}>
        <span className={"eyebrow"}>Our Construction Services</span>
        <h2 className={"title"} style={{"marginBottom": "44px"}}>End-to-End Construction Solutions</h2>
        <div className={"services-grid"}>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M4 21V7l8-4 8 4v14M9 21v-7h6v7M9 11h.01M15 11h.01M12 11h.01M9 7h.01M15 7h.01M12 7h.01"}></path>
            </svg>
            <h4>Residential Construction</h4>
            <p>Custom homes and residential complex construction.</p>
          </div>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M3 21V9l6-4 6 4v12M15 21V5l6-2v18M3 21h18"}></path>
            </svg>
            <h4>Commercial Construction</h4>
            <p>Offices, retail spaces, and commercial establishments built to perfection.</p>
          </div>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M3 21V10l4-2 4 3 4-4 6 3v11H3Z"}></path>
              <circle cx={"18"} cy={"6"} r={"2"}></circle>
            </svg>
            <h4>Industrial Construction</h4>
            <p>Factories, warehouses, and industrial structures with high durability.</p>
          </div>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"m3 21 3.6-1 11-11-2.6-2.6-11 11L3 21Zm11-14.6L16.6 4"}></path>
              <path d={"M4 21h4"}></path>
            </svg>
            <h4>Renovation &amp; Reconstruction</h4>
            <p>Transforming existing spaces with modern upgrades.</p>
          </div>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <rect x={"3"} y={"10"} width={"18"} height={"6"} rx={"1"}></rect>
              <path d={"M6 10V7h12v3M8 16v3M16 16v3"}></path>
            </svg>
            <h4>Structural Works</h4>
            <p>RCC works, steel structures, and architectural finishes.</p>
          </div>
          <div className={"service-card reveal in"}>
            <svg className={"service-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <rect x={"5"} y={"3"} width={"14"} height={"18"} rx={"2"}></rect>
              <path d={"M9 3v2h6V3M9 10h6M9 14h6M9 18h3"}></path>
            </svg>
            <h4>Project Management</h4>
            <p>Complete project management with cost, time &amp; quality control.</p>
          </div>
        </div>
      </div>
    </section>

    <section className={"bg-light"}>
      <div className={"container why-grid"}>
        <div className={"why-copy reveal in"}>
          <span className={"eyebrow"}>Why Choose MoArtForm</span>
          <h2 className={"title"}>Reliable Construction. Proven Results.</h2>
          <p className={"lede"}>We focus on delivering strong, safe, and sustainable structures with complete transparency.
          </p>
          <a href={"/contact"} className={"btn btn-teal"} style={{"marginTop": "26px"}}>Schedule Consultation →</a>
        </div>
        <div className={"stat-panel reveal in"}>
          <div className={"sp-item"}>
            <svg className={"sp-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M3 21V9l8-6 8 6v12M9 21v-6h6v6"}></path>
            </svg>
            <div className={"num"}>50+</div>
            <div className={"lbl"}>Projects Completed</div>
          </div>
          <div className={"sp-item"}>
            <svg className={"sp-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <circle cx={"9"} cy={"8"} r={"3"}></circle>
              <circle cx={"17"} cy={"9"} r={"2.4"}></circle>
              <path d={"M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"}></path>
            </svg>
            <div className={"num"}>10+</div>
            <div className={"lbl"}>Years Experience</div>
          </div>
          <div className={"sp-item"}>
            <svg className={"sp-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M4 4h6l2-2 2 2h6v4a10 10 0 0 1-10 14A10 10 0 0 1 4 8V4Z"}></path>
            </svg>
            <div className={"num"}>100+</div>
            <div className={"lbl"}>Skilled Professionals</div>
          </div>
          <div className={"sp-item"}>
            <svg className={"sp-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"m12 2 2.6 5.4 6 .8-4.3 4.1 1 5.9L12 15.4l-5.3 2.8 1-5.9L3.4 8.2l6-.8L12 2Z"}></path>
            </svg>
            <div className={"num"}>100%</div>
            <div className={"lbl"}>Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div className={"container"}>
        <span className={"eyebrow"}>Our Construction Process</span>
        <h2 className={"title"}>A Seamless Journey From Start To Finish</h2>
        <div className={"process-track"}>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>01</div>
            <h4>Planning &amp; Design</h4>
            <p>Detailed planning and structural design for perfect execution.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>02</div>
            <h4>Site Preparation</h4>
            <p>Site analysis, excavation, and preparation for strong foundations.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>03</div>
            <h4>Construction</h4>
            <p>Quality construction with skilled workforce and strict supervision.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>04</div>
            <h4>Quality Check</h4>
            <p>Multi-level quality inspection to ensure lasting strength.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>05</div>
            <h4>Handover</h4>
            <p>Timely project delivery with complete transparency.</p>
          </div>
        </div>
      </div>
    </section>

    <section id={"projects"} style={{"paddingTop": "0"}}>
      <div className={"container"} style={{"marginBottom": "34px"}}>
        <span className={"eyebrow"}>Featured Construction Projects</span>
      </div>
      <Portfolio projects={projects} mode="construction" />
    </section>

    <section className={"cta-band"}>
      <div className={"container cta-inner"}>
        <div>
          <h3>Let's Build Something Extraordinary</h3>
          <p>Share your construction goals with us and we'll bring your vision to life with precision and passion.</p>
        </div>
        <div className={"cta-btns"}>
          <a href={"/contact"} className={"btn btn-white"}>Start Your Project →</a>
          <a href={"/contact"} className={"btn btn-outline-white"} style={{"borderColor": "#fff"}}>Talk To Our Experts →</a>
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
            <li><a href={"/contact"}>Turnkey Solutions</a></li>
            <li><a href={"/contact"}>Project Consultancy</a></li>
            <li><a href={"/contact"}>Landscape Design</a></li>
            <li><a href={"/construction"}>Construction</a></li>
            <li><a href={"/contact"}>Renovation &amp; Facade Design</a></li>
          </ul>
        </div>
        <div>
          <h5>Contact Us</h5>
          <div className={"contact-line"}>Plot No. 140, Kolathia, Khandagiri, Bhubaneswar, Odisha, PIN - 751019</div>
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




    <SiteInteractions page="construction" />
  </>;
}
