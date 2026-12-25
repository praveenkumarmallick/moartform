// Migrated from about.html; existing content and CSS classes preserved.
import SiteInteractions from "../SiteInteractions";
export default function AboutContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/about.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/page-hero.css"} precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify([{"@context": "https://schema.org", "@type": "AboutPage", "name": "About Moartform Consultant Pvt. Ltd.", "description": "Learn about the mission, vision, and team behind Moartform, an architecture and interior design studio in Bhubaneswar.", "url": "https://www.moartform.com/about", "mainEntity": {"@id": "https://www.moartform.com/#organization"}}, {"@context": "https://schema.org", "@type": "Architect", "@id": "https://www.moartform.com/#organization", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com", "logo": "https://www.moartform.com/images/Logo%2003%20copy.png", "image": "https://www.moartform.com/images/og-image.jpg", "description": "Architecture, Interior Design, Construction, and Project Consultancy based in Bhubaneswar, Odisha.", "telephone": "+91-9438813658", "email": "office@moartform.com", "address": {"@type": "PostalAddress", "streetAddress": "Plot No. 140, Kolathia, Khandagiri", "addressLocality": "Bhubaneswar", "addressRegion": "Odisha", "postalCode": "751019", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 20.2534041, "longitude": 85.7829898}, "founder": {"@type": "Person", "name": "Subrat Kumar Maharana", "jobTitle": "Founder & Principal Architect"}, "employee": [{"@type": "Person", "name": "Bharat Bhushan", "jobTitle": "Head of Interior Design"}, {"@type": "Person", "name": "Gaurishankar Mitra", "jobTitle": "Lead Design Coordinator"}], "areaServed": "Odisha", "sameAs": ["https://www.facebook.com/MOARTFORM", "https://www.instagram.com/moartform_odisha"]}]).replace(/</g, "\\u003c")}} />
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
          <li><a href={"/construction"}>Construction</a></li>
          <li><a href={"/services"}>Services</a></li>
          <li><a href={"/projects"}>Projects</a></li>
          <li><a href={"/about"} className={"active"}>About Us</a></li>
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
<main id={"main-content"}>
    <section className={"page-hero"}>
      <div className={"container page-hero-inner"}>
        <span className={"eyebrow"}>About Us</span>
        <h1>Building a Legacy of Thoughtful Design</h1>
        <p>We bring together design expertise, technical care, and a client-first approach to create spaces with lasting
          value.</p>
      </div>
    </section>

    <section id={"story"}>
      <div className={"container story-grid"}>
        <div className={"story-img reveal in"}>
          <div className={"main"}>
            <img src={"/images/Subrat Kumar Moharana.png"} alt={"MOARTFORM studio at work"} />
          </div>
          <div className={"story-badge"}>
            <div className={"num"}>10+</div>
            <div className={"lbl"}>YEARS OF<br />EXCELLENCE</div>
          </div>
        </div>
        <div className={"story-copy reveal in"}>
          <span className={"eyebrow"}>Our Story</span>
          <h2 className={"title"}>Where Vision Meets Craftsmanship</h2>
          <p className={"lede"}>MOARTFORM Consultant Pvt. Ltd. was founded on a simple belief: that architecture should do
            more
            than shelter. It should
            shape how people live, work, and feel every single day. What began as a small studio taking on residential
            commissions
            has grown into a full-service architecture, design, and construction consultancy trusted across Bhubaneswar,
            Cuttack,
            and Hyderabad.</p>
          <p className={"lede"} style={{"marginTop": "0"}}>Today, our multidisciplinary team of architects, interior designers,
            landscape designers, and construction professionals work as one, guiding every project from the first sketch
            to the final handover.
            From concept
            development and detailed design to execution and project completion, we deliver end-to-end solutions that
            combine
            creativity, technical expertise, and uncompromising quality. Every project is driven by a single purpose: to
            create
            spaces that are functional, timeless, and inspiring for the people who experience them.</p>
          <div className={"founder-line"}>
            <div>
              <div className={"founder-sig"}>Subrat Kumar Maharana</div>
              <div className={"founder-role"}>Founder &amp; Principal Architect</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className={"bg-navy"} style={{"padding": "0"}}>
      <div className={"container"}>
        <div className={"stats-strip"}>
          <div className={"stat reveal in"}>
            <div className={"num"}>100+</div>
            <div className={"lbl"}>Projects Delivered</div>
          </div>
          <div className={"stat reveal in"}>
            <div className={"num"}>10+</div>
            <div className={"lbl"}>Years of Experience</div>
          </div>
          <div className={"stat reveal in"}>
            <div className={"num"}>10+</div>
            <div className={"lbl"}>Design Professionals</div>
          </div>
          <div className={"stat reveal in"}>
            <div className={"num"}>100%</div>
            <div className={"lbl"}>Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>

    <section className={"bg-light"}>
      <div className={"container"}>
        <div className={"mv-grid"}>
          <div className={"mv-card reveal in"}>
            <svg className={"mv-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <circle cx={"12"} cy={"12"} r={"9"}></circle>
              <circle cx={"12"} cy={"12"} r={"4"}></circle>
              <circle cx={"12"} cy={"12"} r={"0.6"} fill={"currentColor"}></circle>
            </svg>
            <h3>Our Mission</h3>
            <p>To design spaces that balance beauty, functionality, and sustainability â delivering architecture and
              interiors that genuinely improve the way our clients live and work, through honest collaboration and
              technical precision at every stage.</p>
          </div>
          <div className={"mv-card reveal in"}>
            <svg className={"mv-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"}></path>
              <circle cx={"12"} cy={"12"} r={"3"}></circle>
            </svg>
            <h3>Our Vision</h3>
            <p>To be recognized as India's most trusted design consultancy â known not for the size of our projects, but
              for the consistency of our thinking, the quality of our craft, and the trust our clients place in us long
              after handover.</p>
          </div>
        </div>
      </div>
    </section>

    <section id={"values"}>
      <div className={"container"}>
        <div className={"section-head reveal in"} style={{"marginBottom": "44px"}}>
          <span className={"eyebrow"}>What Drives Us</span>
          <h2 className={"title"}>Our Core Values</h2>
        </div>
        <div className={"values-grid"}>
          <div className={"value-card reveal in"}>
            <svg className={"value-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M12 2 3 7v6c0 5 4 9 9 9s9-4 9-9V7l-9-5Z"}></path>
            </svg>
            <h4>Integrity</h4>
            <p>Transparent pricing, honest timelines, and design decisions we can always stand behind.</p>
          </div>
          <div className={"value-card reveal in"}>
            <svg className={"value-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M9 18h6M10 22h4M12 2a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 2Z"}></path>
            </svg>
            <h4>Innovation</h4>
            <p>We bring the latest design technology and material thinking to every brief, however small.</p>
          </div>
          <div className={"value-card reveal in"}>
            <svg className={"value-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M12 3c2 2.5 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5.5 4-8Z"}></path>
              <path d={"M12 15v6"}></path>
            </svg>
            <h4>Sustainability</h4>
            <p>Passive design, local materials, and long-term thinking guide every plan we draw.</p>
          </div>
          <div className={"value-card reveal in"}>
            <svg className={"value-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <circle cx={"9"} cy={"8"} r={"3"}></circle>
              <circle cx={"17"} cy={"9"} r={"2.4"}></circle>
              <path d={"M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"}></path>
            </svg>
            <h4>Collaboration</h4>
            <p>We design with our clients, not just for them â every voice at the table matters.</p>
          </div>
        </div>
      </div>
    </section>

    <section id={"milestones"}>
      <div className={"container"}>
        <div className={"section-head reveal in"} style={{"marginBottom": "0", "textAlign": "center"}}>
          <span className={"eyebrow"}>Our Journey</span>
          <h2 className={"title"}>Milestones Along the Way</h2>
        </div>

        <div className={"timeline"}>
          <div className={"tl-item reveal in"}>
            <div className={"tl-year"}>2014</div>
            <div className={"tl-dot"}></div>
            <div className={"tl-content"}>
              <h4>Company Founded</h4>
              <p>MOARTFORM was established with a vision to create meaningful spaces through thoughtful architecture,
                innovative design, and creative excellence.</p>
            </div>
          </div>

          <div className={"tl-item reveal in"}>
            <div className={"tl-year"}>Bhubaneswar</div>
            <div className={"tl-dot"}></div>
            <div className={"tl-content"}>
              <h4>Our Headquarters</h4>
              <p>Operating from our office in Bhubaneswar, Odisha, we bring architectural ideas to life through
                integrated
                design and project consultancy.</p>
            </div>
          </div>

          <div className={"tl-item reveal in"}>
            <div className={"tl-year"}>Odisha</div>
            <div className={"tl-dot"}></div>
            <div className={"tl-content"}>
              <h4>Growing Across the Region</h4>
              <p>Expanding our project portfolio across Bhubaneswar, Cuttack, Rourkela, and other cities throughout
                Odisha.
              </p>
            </div>
          </div>

          <div className={"tl-item reveal in"}>
            <div className={"tl-year"}>Beyond Odisha</div>
            <div className={"tl-dot"}></div>
            <div className={"tl-content"}>
              <h4>Expanding Our Reach</h4>
              <p>Taking our design expertise beyond Odisha, with projects and professional engagements in Hyderabad and
                other growing urban centres.</p>
            </div>
          </div>

          <div className={"tl-item reveal in"}>
            <div className={"tl-year"}>2026</div>
            <div className={"tl-dot"}></div>
            <div className={"tl-content"}>
              <h4>Continuing the Journey</h4>
              <p>Building on our experience and expanding our vision across architecture, interior design, construction,
                planning,
                landscape, engineering, and turnkey solutions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>


    <section className={"bg-navy section-tight"} id={"clients"}>
      <div className={"container"}>
        <span className={"eyebrow on-dark"} style={{"textAlign": "center", "display": "block"}}>Trusted By</span>
        <h2 className={"title"} style={{"textAlign": "center", "color": "#fff", "marginTop": "8px"}}>Our Clients</h2>

        <div className={"marquee"} style={{"marginTop": "40px"}}>
          <div className={"marquee-track"}>
            
            <div className={"client-logo"}><img src={"/images/Company Logos/tcs-logo.png"} alt={"TCS"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/birla-logo.png"} alt={"Birla"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/jsw-logo.png"} alt={"JSW"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/news-18-logo.png"} alt={"News18"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/vedanta-logo.png"} alt={"Vedanta"} />
            </div>
            
            <div className={"client-logo"}><img src={"/images/Company Logos/tcs-logo.png"} alt={"TCS"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/birla-logo.png"} alt={"Birla"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/jsw-logo.png"} alt={"JSW"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/news-18-logo.png"} alt={"News18"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/vedanta-logo.png"} alt={"Vedanta"} /></div>
            
            <div className={"client-logo"}><img src={"/images/Company Logos/tcs-logo.png"} alt={"TCS"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/birla-logo.png"} alt={"Birla"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/jsw-logo.png"} alt={"JSW"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/news-18-logo.png"} alt={"News18"} /></div>
            <div className={"client-logo"}><img src={"/images/Company Logos/vedanta-logo.png"} alt={"Vedanta"} /></div>
          </div>
        </div>
      </div>
    </section>

    <section className={"cta-band"}>
      <div className={"container cta-inner"}>
        <div>
          <h3>Let's Build Something Extraordinary</h3>
          <p>Whether you're planning a dream home, office, or commercial project, our team is ready to bring your vision
            to life.</p>
        </div>
        <div className={"cta-btns"}>
          <a href={"/#contact"} className={"btn btn-white"}>Start Your Project â</a>
          <a href={"/#contact"} className={"btn btn-outline-white"} style={{"borderColor": "#fff"}}>Contact Us â</a>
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
          <p>We create timeless architectural experiences through thoughtful design, technical precision, and innovative
            solutions.</p>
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
            <li><a href={"/construction"}>Construction</a></li>
            <li><a href={"/contact"}>Landscape Design</a></li>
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
        <div>Â© 2026 MOARTFORM Consultant Pvt. Ltd. All Rights Reserved.</div>
        <div><a href={"#"}>Privacy Policy</a><a href={"#"}>Terms &amp; Conditions</a></div>
      </div>
    </div>
  </footer>


    <SiteInteractions page="about" />
  </>;
}
