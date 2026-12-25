// Migrated from contact.html; existing content and CSS classes preserved.
import SiteInteractions from "../SiteInteractions";
export default function ContactContent({ projects = [] }) {
  return <>
    <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Lato:wght@400;500;600;700&family=Roboto:wght@400;500;600&family=Inter:wght@400;500;600&family=Open+Sans:wght@400;600&display=swap"} precedence="moartform" />
    <link rel="stylesheet" href={"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/contact.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/header-footer.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/typography.css"} precedence="moartform" />
    <link rel="stylesheet" href={"/css/page-hero.css"} precedence="moartform" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "ContactPage", "name": "Contact Moartform Consultant Pvt. Ltd.", "description": "Contact page for Moartform, an architecture and interior design firm in Bhubaneswar, Odisha.", "url": "https://www.moartform.com/contact", "mainEntity": {"@type": "Architect", "name": "Moartform Consultant Pvt. Ltd.", "url": "https://www.moartform.com", "logo": "https://www.moartform.com/images/Logo%2003%20copy.png", "image": "https://www.moartform.com/images/og-contact.jpg", "telephone": "+91-9438813658", "email": "office@moartform.com", "address": {"@type": "PostalAddress", "streetAddress": "Plot No. 140, Kolathia, Khandagiri", "addressLocality": "Bhubaneswar", "addressRegion": "Odisha", "postalCode": "751019", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 20.2534041, "longitude": 85.7829898}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "10:30", "closes": "19:30"}], "contactPoint": {"@type": "ContactPoint", "telephone": "+91-9438813658", "contactType": "customer service", "areaServed": "IN", "availableLanguage": ["English", "Hindi", "Odia"]}, "sameAs": ["https://www.facebook.com/MOARTFORM", "https://www.instagram.com/moartform_odisha"]}}).replace(/</g, "\\u003c")}} />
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
          <li><a href={"/about"}>About Us</a></li>
          <li><a href={"/contact"} className={"active"}>Contact</a></li>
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
    <section className={"page-hero contact-hero"}>
      <div className={"container contact-hero-inner"}>
        <div className={"hero-copy reveal in"}>
          <span className={"eyebrow"}>Contact Us</span>
          <h1>Let's Build Your Vision Together</h1>
          <p>Whether you're planning a dream home, commercial project, or renovation, our experts are here to guide you.
          </p>
          <a href={"/contact#form"} className={"btn btn-teal"}>Schedule Consultation â</a>
        </div>
        <div className={"info-card reveal in"}>
          <div className={"ic-head"}>
            <svg className={"ic-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
              <circle cx={"12"} cy={"12"} r={"9"}></circle>
              <path d={"M12 7v5l3 3"}></path>
            </svg>
            <div>
              <div className={"ic-title"}>Response Time</div>
              <div className={"ic-value"}>Within 24 Hours</div>
            </div>
          </div>
          <div className={"plist-title"}>Projects</div>
          <ul className={"plist"}>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Residential</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Commercial</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Interior</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Renovation</li>
          </ul>
        </div>
      </div>
    </section>

    <div className={"container"}>
          <div className={"quick-cards"}>
            <div className={"qc-card reveal in"}>
              <div className={"qc-icon"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <path d={"M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"}></path>
                  <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
                </svg></div>
              <h4>Visit Us</h4>
              <p>Moartform Consultant Pvt. Ltd.<br />Plot No. 140, Kolathia, Khandagiri,Bhubaneswar, Odisha, PIN - 751019</p>
              <a href={"https://maps.app.goo.gl/8zoWKbZu2MG3DZDs6"} className={"qc-link"} target={"_blank"}>Get Directions â</a>
            </div>
            <div className={"qc-card reveal in"}>
              <div className={"qc-icon"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <path d={"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.8 2.1Z"}></path>
                </svg></div>
              <h4>Call Us</h4>
              <p>+91 94388 13658<br />+91 99389 43464<br />Mon - Sat   10:30 AM - 7:30 PM</p>
              <a href={"tel:+919438813658"} className={"qc-link"}>Call Now â</a>
            </div>
            <div className={"qc-card reveal in"}>
              <div className={"qc-icon"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <rect x={"2"} y={"4"} width={"20"} height={"16"} rx={"2"}></rect>
                  <path d={"m2 6 10 7L22 6"}></path>
                </svg></div>
              <h4>Email Us</h4>
              <p>office@moartform.com<br />moartformconsultant@gmail.com<br />We'll respond within 24 hours.</p>
              <a href={"mailto:office@moartform.com"} className={"qc-link"}>Send Email â</a>
            </div>
          </div>
    </div>

    <section id={"form"}>
      <div className={"container form-grid"}>
        <div className={"reveal in"}>
          <span className={"eyebrow"}>Get In Touch</span>
          <h2 className={"title"}>Let's Discuss Your Project</h2>
          <p className={"lede"}>We believe every successful project starts with a meaningful conversation.</p>
          <ul className={"talk-checklist"}>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Residential Design</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Commercial Architecture</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Interior Design</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Renovation</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Planning Approval</li>
            <li><svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"}>
                <path d={"M4 12l5 5L20 6"}></path>
              </svg> Design Development</li>
          </ul>
          <div className={"contact-meta"}>
            <div className={"meta-row"}>
              <div className={"meta-icon"}><svg width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <path d={"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.8 2.1Z"}></path>
                </svg></div>
              <div>
                <div className={"m-title"}>Phone</div>
                <div className={"m-val"}>+91 94388 13658<br />+91 99389 43464</div>
              </div>
            </div>
            <div className={"meta-row"}>
              <div className={"meta-icon"}><svg width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <rect x={"2"} y={"4"} width={"20"} height={"16"} rx={"2"}></rect>
                  <path d={"m2 6 10 7L22 6"}></path>
                </svg></div>
              <div>
                <div className={"m-title"}>Email</div>
                <div className={"m-val"}>office@moartform.com<br />moartformconsultant@gmail.com</div>
              </div>
            </div>
            <div className={"meta-row"}>
              <div className={"meta-icon"}><svg width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <path d={"M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"}></path>
                  <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
                </svg></div>
              <div>
                <div className={"m-title"}>Office</div>
                <div className={"m-val"}>Moartform Consultant Pvt. Ltd.<br />Plot No. 140, Kolathia, Khandagiri, Bhubaneswar,
                  Odisha, PIN - 751019</div>
              </div>
            </div>
            <div className={"meta-row"}>
              <div className={"meta-icon"}><svg width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
                  <circle cx={"12"} cy={"12"} r={"9"}></circle>
                  <path d={"M12 7v5l3 3"}></path>
                </svg></div>
              <div>
                <div className={"m-title"}>Working Hours</div>
                <div className={"m-val"}>Mon - Sat : 10:30 AM - 7:30 PM<br />Sunday : Closed</div>
              </div>
            </div>
          </div>
        </div>

        <div className={"form-card reveal in"}>
          <form id={"contactForm"}>
            <div className={"form-row"}>
              <div className={"field"}><label>Your Name</label><input type={"text"} name={"name"} placeholder={"Enter your full name"} required />
              </div>
              <div className={"field"}><label>Email Address</label><input type={"email"} name={"email"} placeholder={"Enter your email"} required />
              </div>
            </div>
            <div className={"form-row"}>
              <div className={"field"}><label>Phone Number</label><input type={"tel"} name={"phone"} placeholder={"Enter your phone number"} /></div>
              <div className={"field"}>
                <label>Project Type</label>
                <select name={"project"}>
                  <option value={""}>Select project type</option>
                  <option>Residential Design</option>
                  <option>Commercial Architecture</option>
                  <option>Interior Design</option>
                  <option>Renovation</option>
                  <option>Design Development</option>
                </select>
              </div>
            </div>
            <div className={"form-row"}>
              <div className={"field"}>
                <label>Estimated Budget</label>
                <select name={"budget"}>
                  <option value={""}>Select your budget range</option>
                  <option>Under â¹10 Lakhs</option>
                  <option>â¹10 - 25 Lakhs</option>
                  <option>â¹25 - 50 Lakhs</option>
                  <option>â¹50 Lakhs +</option>
                </select>
              </div>
              <div className={"field"}><label>Project Location</label><input type={"text"} name={"location"} placeholder={"Enter city / area"} /></div>
            </div>
            <div className={"form-row"}>
              <div className={"field full"}>
                <label>Your Message</label>
                <textarea placeholder={"Tell us about your project, requirements, and timeline..."} name={"message"}></textarea>
              </div>
            </div>
            <button type={"submit"} className={"btn btn-teal"}>Send Message â</button>
          </form>
        </div>
      </div>
      
    </section>

    <section className={"bg-navy section-tight"}>
      <div className={"container"}>
        <div className={"center-head reveal in"}>
          <span className={"eyebrow"}>Why Contact MoArtForm</span>
          <h2 className={"title"}>Why Clients Contact Us</h2>
        </div>
        <div className={"why-grid"}>
          <div className={"why-item reveal in"}>
            <svg className={"why-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <circle cx={"9"} cy={"8"} r={"3"}></circle>
              <circle cx={"17"} cy={"9"} r={"2.4"}></circle>
              <path d={"M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"}></path>
            </svg>
            <h4>Experienced Architects</h4>
            <p>A highly skilled team with years of expertise in delivering exceptional designs.</p>
          </div>
          <div className={"why-item reveal in"}>
            <svg className={"why-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"M4 4h16v11H8l-4 4V4Z"}></path>
            </svg>
            <h4>Transparent Communication</h4>
            <p>Clear, consistent, and honest communication at every stage of your project.</p>
          </div>
          <div className={"why-item reveal in"}>
            <svg className={"why-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <circle cx={"12"} cy={"12"} r={"9"}></circle>
              <path d={"M12 7v5l3 3"}></path>
            </svg>
            <h4>Timely Delivery</h4>
            <p>We value your time and ensure every project is delivered on schedule.</p>
          </div>
          <div className={"why-item reveal in"}>
            <svg className={"why-icon"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.4"}>
              <path d={"m3 21 3.6-1 11-11-2.6-2.6-11 11L3 21Zm11-14.6L16.6 4"}></path>
            </svg>
            <h4>Customized Solutions</h4>
            <p>Tailored designs that reflect your vision, needs, and lifestyle perfectly.</p>
          </div>
        </div>
      </div>
    </section>

    <section className={"bg-light"}>
      <div className={"container"}>
        <div className={"center-head reveal in"}>
          <span className={"eyebrow"}>Our Consultation Process</span>
          <h2 className={"title"}>From Inquiry to Incredible</h2>
        </div>
        <div className={"process-track"}>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>01</div>
            <h4>Submit Inquiry</h4>
            <p>Share your project details with us through the contact form.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>02</div>
            <h4>Project Discussion</h4>
            <p>We connect with you to understand your vision, needs, and expectations.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>03</div>
            <h4>Site Visit</h4>
            <p>Our team visits the site to analyze and gather key insights.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>04</div>
            <h4>Quotation</h4>
            <p>We provide a detailed proposal tailored to your requirements.</p>
          </div>
          <div className={"process-step reveal in"}>
            <div className={"process-num"}>05</div>
            <h4>Design Begins</h4>
            <p>Once confirmed, our team begins crafting your dream space.</p>
          </div>
        </div>
      </div>
    </section>

    <section style={{"padding": "0"}}>
      <div className={"map-wrap"}>
        <iframe src={"https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d278.4197320933067!2d85.7829898!3d20.2534041!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7c174e5d8d7%3A0x9debe22cd1028b3e!2s7Q3M%2B87F%2C%20Kharavel%20Pk%2C%20Shreekhetra%20Vihar%2C%20Khandagiri%2C%20Bhubaneswar%2C%20Odisha%20751019!5e1!3m2!1sen!2sin!4v1783754486011!5m2!1sen!2sin"} width={"600"} height={"450"} style={{"border": "0"}} allowFullScreen loading={"lazy"} referrerPolicy={"strict-origin-when-cross-origin"}></iframe>
        <div className={"office-card reveal in"}>
          <div className={"oc-icon"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.5"}>
              <path d={"M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"}></path>
              <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
            </svg></div>
          <h4>Our Office</h4>
          <p>Moartform Consultant Pvt. Ltd.<br />Plot No. 140, Kolathia, Khandagiri, Bhubaneswar, Odisha, PIN - 751019</p>
          <a href={"https://maps.app.goo.gl/8zoWKbZu2MG3DZDs6"} target={"_blank"}>Get Directions â</a>
        </div>
      </div>
    </section>

    <section>
      <div className={"container"}>
        <div className={"center-head reveal in"} style={{"textAlign": "left"}}>
          <span className={"eyebrow"}>Frequently Asked Questions</span>
          <h2 className={"title"}>Have Questions? We've Got Answers</h2>
        </div>
        <div className={"faq-grid"}>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>How soon will you respond to my inquiry?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>We respond to every inquiry within 24 hours on business days, usually much sooner during working hours.
              </p>
            </div>
          </div>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>How much does architectural design cost?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>Costs vary by scope, size, and location. Share your project details in the form above and we'll send a
                tailored estimate.</p>
            </div>
          </div>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>Do you undertake projects outside Odisha?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>Yes, we've delivered projects across Bengaluru, Hyderabad, Pune, Mumbai, and beyond, and can work with
                clients pan-India.</p>
            </div>
          </div>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>Do you provide construction supervision?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>Yes, our execution support service includes on-site guidance, coordination, and quality control through
                completion.</p>
            </div>
          </div>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>Can I schedule an online consultation?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>Absolutely â video consultations are available for clients who prefer to start remotely before an
                in-person site visit.</p>
            </div>
          </div>
          <div className={"faq-item reveal in"}>
            <div className={"faq-q"}>What is the typical timeline for a project?<span className={"plus"}>+</span></div>
            <div className={"faq-a"}>
              <p>Timelines depend on project size and complexity, ranging from a few weeks for interiors to several
                months
                for full builds.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className={"cta-band"}>
      <div className={"container cta-inner"}>
        <div>
          <h3>Ready to Start Building?</h3>
          <p>Your dream space begins with a conversation. Let's create something extraordinary together.</p>
        </div>
        <div className={"cta-btns"}>
          <a href={"/contact#form"} className={"btn btn-white"}>Schedule Consultation â</a>
          <a href={"tel:+91 94388 13658"} className={"btn btn-outline-white"} style={{"borderColor": "#fff"}}>Call Now â</a>
        </div>
      </div>
    </section>
  </main>
<footer>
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
            <li><a href={"/contact"}>Landscape Design</a></li>
            <li><a href={"/construction"}>Construction</a></li>
            <li><a href={"/contact"}>Renovation &amp; Facade Design</a></li>
          </ul>
        </div>
        <div>
          <h5>Contact Us</h5>
          <div className={"contact-line"}>Plot No. 140, Kolathia, Khandagiri,<br />Bhubaneswar, Odisha 751019</div>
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





    <SiteInteractions page="contact" />
  </>;
}
