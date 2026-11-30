import "./PostHeroSections.css";
import { FormEvent, useEffect, useRef, useState, type ReactNode } from "react";
import FigmaServiceCard from "./FigmaServiceCard";
import PromoTicket from "./PromoTicket";
import { Link } from "react-router-dom";
import { submitEnquiry } from "../lib/enquiryApi";
const CONTACT_EMAIL = "kahabhns@gmail.com";
const BASE_URL = import.meta.env.BASE_URL ?? '';

const assetUrl = (path: string) => {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const base = BASE_URL && BASE_URL.endsWith("/") ? BASE_URL.slice(0, -1) : (BASE_URL || "");
  return `${base}${cleanPath}`;
};

const FEATURE_IMAGE = new URL("../../new.jpg", import.meta.url).href;
const SHOWREEL_VIDEO = assetUrl("videos/storefront-showreel.webm");
const SHOWREEL_POSTER = assetUrl("videos/storefront-showreel-poster.webp");

const PROJECTS = [
  {
    image: assetUrl("case-studies/store_1/image.webp"),
    title: "MPR Sportswear",
    category: "Storefront strategy · Mobile commerce · CRO",
    slug: "mpr-sportswear",
  },
  {
    image: assetUrl("case-studies/store_2/WEDKO_cover.webp"),
    title: "Wink Home",
    category: "Mobile UX · Cart clarity · CRO",
    slug: "wink-home",
  },
  {
    image: assetUrl("case-studies/store_3/Home Page 1.webp"),
    title: "Street Vault",
    category: "Collection UX · Product discovery · CRO",
    slug: "street-vault",
  },
  {
    image: assetUrl("case-studies/store_4/cover_image.webp"),
    title: "Rider Parts",
    category: "Merchandising · Storefront UX · CRO",
    slug: "rider-parts",
  },
];

const LOGOS = [
  "Group 129.png",
  "Group 137.png",
  "Group 138.png",
  "Group 139.png",
  "Group 141.png",
  "Group 142.png",
  "Group 143.png",
  "Group 144.png",
  "n8n-logo.png",
].map((fileName) => ({
  fileName,
  src: assetUrl(`logos/${fileName}`),
}));

const SERVICES = [
  ["01", "Shopify websites", "Premium storefronts engineered for conversion and scale"],
  ["02", "AI automation", "Intelligent workflows for leads, support, operations and retention"],
  ["03", "Product advertising", "Scroll-stopping creative built to turn attention into demand"],
  ["04", "Digital marketing", "Paid media, CRO and lifecycle campaigns connected to revenue"],
];

const PROCESS = [
  ["01", "Discover", "We uncover the offer, audience and biggest growth opportunities."],
  ["02", "Design", "We shape a premium experience around clarity, trust and conversion."],
  ["03", "Build", "We develop the storefront and connect the automation behind it."],
  ["04", "Scale", "We launch campaigns, learn from data and improve continuously."],
];

type PostHeroSectionsProps = {
  showPortfolio?: boolean;
  afterLogo?: ReactNode;
};

function ShowreelSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reducedMotion.matches) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px 0px", threshold: 0.05 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section className="showreelSection" aria-label="Selected storefront showreel">
      <div className="showreelFrame">
        <video
          ref={videoRef}
          className="showreelVideo"
          poster={SHOWREEL_POSTER}
          muted
          loop
          playsInline
          controls
          preload="none"
          width="1440"
          height="952"
        >
          <source src={SHOWREEL_VIDEO} type="video/webm" />
        </video>
      </div>
    </section>
  );
}

export default function PostHeroSections({
  showPortfolio = true,
  afterLogo,
}: PostHeroSectionsProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const service = String(data.get("service") || "").trim();
    const budget = String(data.get("budget") || "").trim();
    const project = String(data.get("project") || "").trim();
    const website = String(data.get("website") || "").trim();

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");
    try {
      await submitEnquiry({ name, email, company, service, budget, message: project, website });
      form.reset();
      setSubmitSuccess("Thanks — your enquiry has been saved. We’ll get back to you shortly.");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not send your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="postHero">
      {showPortfolio && <section className="featureSection" id="works">
        <div className="featureMedia">
          <img
            src={FEATURE_IMAGE}
            alt="Featured creative campaign"
            decoding="async"
            fetchPriority="high"
          />
          <Link className="featureButton" to="/work" aria-label="View selected work">
            <span>View</span>
            <span className="featureArrow">{"\u2198\uFE0E"}</span>
          </Link>
        </div>

        <div className="featureIntro">
          <p className="sectionKicker">Shopify · AI · Growth</p>
          <h2>Digital systems that sell.</h2>
          <p className="featureCopy">
            We build premium Shopify stores, automate the work behind them and create marketing that turns products into growth.
          </p>
        </div>
      </section>}

      {showPortfolio && <section className="projectsSection" id="selected-work">
        <header className="projectsHeader">
          <p className="sectionKicker">Recent work</p>
          <p>Commerce, automation and campaigns<br />built as one connected system.</p>
        </header>

        <div className="projectGrid">
          {PROJECTS.map((project, index) => (
            <Link to={`/work/${project.slug}`} className="projectCard" key={project.title}>
              <div className="projectImageWrap">
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                <span className="projectNumber">0{index + 2}</span>
              </div>
              <div className="projectMeta">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link className="projectsAllLink" to="/work">View all case studies <span>↗</span></Link>
      </section>}

      <ShowreelSection />

      <section className="logoSection" id="clients" aria-label="Selected clients">
        <div className="logoSectionIntro">
          <p className="sectionKicker">In good company</p>
          <h2>Built with the platforms ambitious brands rely on.</h2>
        </div>
        <div className="logoMarquee">
          <div className="logoTrack">
            {[...LOGOS, ...LOGOS].map((logo, index) => (
              <div className="logoItem" key={`${logo.src}-${index}`} aria-hidden={index >= LOGOS.length}>
                <img
                  className={logo.fileName === "n8n-logo.png" ? "logoImageN8n" : undefined}
                  src={logo.src}
                  alt={index < LOGOS.length ? "Partner logo" : ""}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {afterLogo ? <div className="postHeroAfterLogo">{afterLogo}</div> : null}

      <section className="capabilitiesSection" id="services">
        <header className="capabilitiesIntro">
          <p className="sectionKicker">What we do</p>
          <h2>One agency.<br />One growth system.</h2>
          <p>Strategy, storefront, automation and acquisition—designed to work together.</p>
        </header>

        <div className="serviceList">
          {SERVICES.map(([number, title, description]) => (
            <article className="serviceRow" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="serviceArrow">{"\u2197\uFE0E"}</span>
            </article>
          ))}
        </div>

        <FigmaServiceCard />
      </section>

      <section className="automationSection">
        <div className="automationCopy">
          <p className="sectionKicker">Connected growth</p>
          <h2>Your website should do more than look good.</h2>
          <p>We connect every customer touchpoint so your store attracts, converts and retains more people—with less manual work.</p>
        </div>
        <div className="growthFlow" aria-label="Our connected growth system">
          <div className="flowNode"><span>01</span><strong>Shopify store</strong><small>High-converting foundation</small></div>
          <span className="flowArrow">{"\u2192\uFE0E"}</span>
          <div className="flowNode"><span>02</span><strong>AI automation</strong><small>Smarter operations</small></div>
          <span className="flowArrow">{"\u2192\uFE0E"}</span>
          <div className="flowNode"><span>03</span><strong>Digital marketing</strong><small>Qualified demand</small></div>
          <span className="flowArrow">{"\u2192\uFE0E"}</span>
          <div className="flowNode flowNodeDark"><span>04</span><strong>Scalable growth</strong><small>Measure. Learn. Improve.</small></div>
        </div>
      </section>

      <section className="processSection">
        <header className="processHeader">
          <p className="sectionKicker">How we work</p>
          <h2>Simple process.<br />Serious outcomes.</h2>
        </header>
        <div className="processGrid">
          {PROCESS.map(([number, title, copy]) => (
            <article className="processCard" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="quoteSection">
        <p className="sectionKicker">Our belief</p>
        <blockquote>Great commerce is equal parts experience, intelligence and momentum.</blockquote>
        <div className="quoteCredit">
          <span>Design that earns attention</span>
          <span>Systems that create growth</span>
        </div>
      </section>

      <section className="studioSection" id="studio">
        <p className="sectionKicker">Your next move</p>
        <div className="studioPitch">
          <h2>Ready to build a brand<br />that sells while you sleep?</h2>
          <PromoTicket />
        </div>
        <a href={`mailto:${CONTACT_EMAIL}`}>Tell us about your project <span>{"\u2197\uFE0E"}</span></a>
      </section>

      <section className="contactSection" id="contact">
        <div className="contactIntro">
          <p className="sectionKicker">Contact us</p>
          <h2>Let’s build what’s<br />next, together.</h2>
          <div className="contactDirect">
            <span>Prefer email?</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>

        <form className="contactForm" onSubmit={handleContactSubmit}>
          <label className="contactHoneypot" aria-hidden="true">
            <span>Website</span>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className="contactField">
            <span>Your name</span>
            <span className="glowInputShell">
              <input type="text" name="name" placeholder="Name" required />
            </span>
          </label>
          <label className="contactField">
            <span>Email address</span>
            <span className="glowInputShell">
              <input type="email" name="email" placeholder="you@company.com" required />
            </span>
          </label>
          <label className="contactField">
            <span>Company name</span>
            <span className="glowInputShell">
              <input type="text" name="company" placeholder="Company" />
            </span>
          </label>
          <label className="contactField">
            <span>Service needed</span>
            <span className="glowInputShell">
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Shopify website</option>
                <option>AI automation</option>
                <option>Product advertising</option>
                <option>Digital marketing</option>
              </select>
            </span>
          </label>
          <label className="contactField">
            <span>Project budget</span>
            <span className="glowInputShell">
              <input type="text" name="budget" placeholder="Your estimated budget" />
            </span>
          </label>
          <label className="contactField contactFieldWide">
            <span>Tell us about the project</span>
            <span className="glowInputShell glowTextareaShell">
              <textarea name="project" placeholder="Goals, challenges and timeline..." required />
            </span>
          </label>
          <button className="contactSubmit" type="submit" disabled={isSubmitting}>
            <span>{isSubmitting ? "Saving enquiry…" : "Send enquiry"}</span>
          </button>
          {submitSuccess && <p className="contactFormStatus contactFormSuccess" role="status">{submitSuccess}</p>}
          {submitError && <p className="contactFormStatus contactFormError" role="alert">{submitError}</p>}
        </form>
      </section>

      <footer className="siteFooter">
        <p>© 2026 Convert & Co</p>
        <div>
          <a href="#works">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <Link to="/cro-audit">Free Audit</Link>
          <Link to="/terms-and-conditions">Terms & Conditions</Link>
        </div>
        <a href="#polaroid-hero-container">{"Back to top ↑\uFE0E"}</a>
      </footer>
    </div>
  );
}
