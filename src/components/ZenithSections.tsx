import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Menu,
  Moon,
  PackageCheck,
  Phone,
  ChevronDown,
  X,
  Sun,
} from "lucide-react";
import {
  coveragePoints,
  faqs,
  industries,
  processSteps,
  services,
  WHATSAPP_NUMBER,
} from "../data/siteContent";
import { Brand, Eyebrow } from "./ZenithPrimitives";
import { HeroControlTower } from "./HeroControlTower";
import { FestivalMotionLayer } from "./FestivalMotionLayer";
import { QuoteForm } from "./QuoteForm";
import { OfficeMap } from "./OfficeMap";
import { NetworkCoverageVisualLazy as NetworkCoverageVisual } from "./NetworkCoverageVisualLazy";
import type { FestivalThemePreview } from "../hooks/useFestivalTheme";
import type { FestivalThemeId } from "../config/festivalCalendar";

export function ZenithNavbar({
  mobileNavOpen,
  setMobileNavOpen,
  onQuote,
  themePreview,
  setThemePreview,
  colorMode,
  onToggleColorMode,
}: {
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  onQuote: () => void;
  themePreview: FestivalThemePreview;
  setThemePreview: (theme: FestivalThemePreview) => void;
  colorMode: 'light' | 'dark';
  onToggleColorMode: () => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (mobileNavOpen) navRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    else if (wasOpen.current) menuButtonRef.current?.focus();
    wasOpen.current = mobileNavOpen;
  }, [mobileNavOpen]);

  return (
    <header className="navbar">
      {mobileNavOpen && <button className="nav-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setMobileNavOpen(false)} />}
      <div className="container nav-inner">
        <Brand />
        <nav
          ref={navRef}
          id="primary-navigation"
          className={"nav-links " + (mobileNavOpen ? "nav-links-open" : "")}
          aria-label="Main navigation"
        >
          {[
            "Services",
            "Industries",
            "Our Network",
            "Why Zenith",
            "Get a Quote",
          ].map((item) => (
            <a
              key={item}
              href={
                "#" +
                item
                  .toLowerCase()
                  .replaceAll(" ", "-")
                  .replace("our-network", "network")
                  .replace("get-a-quote", "quote")
                  .replace("why-zenith", "why-zenith")
              }
              onClick={() => setMobileNavOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="mobile-nav-settings">
            <label className="theme-preview-control">
              <span>Festival preview</span>
              <select aria-label="Preview festival theme" value={themePreview} onChange={(event) => setThemePreview(event.target.value as FestivalThemePreview)}>
                <option value="default">Default theme</option>
                <option value="automatic">Automatic by date</option>
                <optgroup label="Festival previews">
                  <option value="diwali">Diwali</option><option value="holi">Holi</option><option value="independence">Independence Day</option>
                  <option value="republic">Republic Day</option><option value="ramadan">Ramadan</option><option value="eid-fitr">Eid al-Fitr</option>
                  <option value="eid-adha">Eid al-Adha / Bakrid</option><option value="pongal">Pongal</option><option value="christmas">Christmas</option>
                  <option value="new-year">New Year</option>
                </optgroup>
              </select>
            </label>
            <button className="theme-mode-toggle" type="button" onClick={onToggleColorMode} aria-label={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={colorMode === 'dark'}>
              {colorMode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              <span>{colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}</span>
            </button>
          </div>
        </nav>
        <div className="nav-actions">
          <label className="theme-preview-control">
            <span>Festival preview</span>
            <select aria-label="Preview festival theme" value={themePreview} onChange={(event) => setThemePreview(event.target.value as FestivalThemePreview)}>
              <option value="default">Default theme</option>
              <option value="automatic">Automatic by date</option>
              <optgroup label="Festival previews">
                <option value="diwali">Diwali</option>
                <option value="holi">Holi</option>
                <option value="independence">Independence Day</option>
                <option value="republic">Republic Day</option>
                <option value="ramadan">Ramadan</option>
                <option value="eid-fitr">Eid al-Fitr</option>
                <option value="eid-adha">Eid al-Adha / Bakrid</option>
                <option value="pongal">Pongal</option>
                <option value="christmas">Christmas</option>
                <option value="new-year">New Year</option>
              </optgroup>
            </select>
          </label>
          <button className="theme-mode-toggle" type="button" onClick={onToggleColorMode} aria-label={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={colorMode === 'dark'} title={`Switch to ${colorMode === 'dark' ? 'light' : 'dark'} mode`}>
            {colorMode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            <span>{colorMode === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <a className="nav-phone" href="tel:+918438185811">
            +91 84381 85811
          </a>
          <button className="button button-primary nav-quote" onClick={onQuote} aria-label="Request a quote">
            Request a Quote <ArrowUpRight size={15} />
          </button>
          <button
            ref={menuButtonRef}
            className="menu-button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            aria-controls="primary-navigation"
            type="button"
          >
            {mobileNavOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Hero({ onQuote, festivalTheme, festivalYear }: { onQuote: () => void; festivalTheme: FestivalThemeId | null; festivalYear?: string }) {
  return (
    <section className="hero" id="home">
      <div className="hero-rings" />
      <FestivalMotionLayer themeId={festivalTheme} scope="hero" />
      <div className="container hero-grid">
        <div className="hero-copy-block">
          <Eyebrow>Driven by precision. Delivered with care.</Eyebrow>
          {festivalTheme === 'new-year' && festivalYear && <div className="new-year-date" aria-label={`New Year's Day, January 1, ${festivalYear}`}><span>NEW YEAR'S DAY</span><strong>JAN 1, {festivalYear}</strong></div>}
          <h1>
            We don&apos;t deliver cargo, <em>we deliver trust.</em>
          </h1>
          <p>
            From freight forwarding and customs clearance to warehousing and
            distribution, Zenith brings connected logistics services together
            around your business requirements.
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={onQuote}>
              Get a Logistics Quote <ArrowUpRight size={16} />
            </button>
            <a className="button button-light" href="#services">
              Explore Our Services <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-proof">
            <div>
              <strong>End-to-end</strong>
              <span>Supply chain support</span>
            </div>
            <div>
              <strong>Air · Sea · Road</strong>
              <span>Multimodal solutions</span>
            </div>
            <div>
              <strong>Chennai</strong>
              <span>Headquartered in India</span>
            </div>
          </div>
        </div>
        <HeroControlTower />
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container trust-inner">
        <p>Integrated logistics capabilities</p>
        <div className="trust-items">
          <span>Freight Forwarding</span>
          <span>Warehousing</span>
          <span>Customs Clearance</span>
          <span>E-commerce Logistics</span>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({
  onQuote,
}: {
  onQuote: (service: string) => void;
}) {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <Eyebrow>What we do</Eyebrow>
          <h2>Logistics services, connected around your needs.</h2>
          <p>
            Explore the capabilities available across the Zenith service
            portfolio. Select a service to share your requirements with our
            team.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ title, copy, icon: Icon, link }) => (
            <article className="service-card" key={title}>
              <div className="service-icon">
                <Icon size={23} />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <button className="text-link" onClick={() => onQuote(title)}>
                {link} <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="section section-white">
      <div className="container split">
        <div className="feature-visual">
          <div className="feature-grid-lines" />
          <Eyebrow dark>A connected approach</Eyebrow>
          <h3>
            One logistics partner. Multiple moving parts, working together.
          </h3>
          <p>
            Bring freight, storage, customs and distribution requirements into
            one conversation with Zenith.
          </p>
          <div className="visual-route">
            <div className="visual-city">
              <MapPin size={15} />
              <b>Origin</b>
              <span>Pickup / Port</span>
            </div>
            <div className="route-line">
              <i />
            </div>
            <div className="visual-city">
              <PackageCheck size={15} />
              <b>Destination</b>
              <span>Delivery point</span>
            </div>
          </div>
        </div>
        <div className="why-copy">
          <Eyebrow>Why work with Zenith</Eyebrow>
          <h2>A logistics partner focused on your business flow.</h2>
          <p>
            Your logistics requirements can involve multiple routes, service
            providers and regulatory touchpoints. Zenith's service portfolio is
            designed to help businesses coordinate these requirements with a
            dedicated point of contact.
          </p>
          <div className="feature-list">
            {[
              [
                "Solutions shaped around your cargo",
                "Discuss cargo type, route, volume and handling requirements.",
              ],
              [
                "Multimodal service options",
                "Explore air, ocean and road movement based on your shipment needs.",
              ],
              [
                "Trade and customs support",
                "Bring clearance and compliance questions into the planning conversation.",
              ],
              [
                "Direct access to the sales team",
                "Share your requirements through WhatsApp and request a callback.",
              ],
            ].map(([title, copy]) => (
              <div className="feature-row" key={title}>
                <span className="feature-check">
                  <Check size={14} />
                </span>
                <div>
                  <b>{title}</b>
                  <span>{copy}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="section industries" id="industries">
      <div className="container">
        <div className="section-head">
          <Eyebrow>Industries we support</Eyebrow>
          <h2>Logistics shaped for different business realities.</h2>
          <p>
            Explore example use cases and start a conversation about the
            handling, movement and distribution needs of your industry.
          </p>
        </div>
        <div className="industry-grid">
          {industries.map(([num, title, copy]) => (
            <article className="industry-card" key={title}>
              <span className="industry-num">{num}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <ArrowUpRight className="industry-arrow" size={18} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NetworkSection() {
  return (
    <section className="section" id="network">
      <div className="container coverage-grid">
        <div className="coverage-copy">
          <Eyebrow>Network & coverage</Eyebrow>
          <h2>Plan your next movement with the right route conversation.</h2>
          <p>
            Tell Zenith where your cargo starts, where it needs to go and what
            it contains. The team can review the route and available service
            options with you.
          </p>
          <div className="coverage-points">
            {coveragePoints.map(({ title, copy, icon: Icon }) => (
              <div key={title}>
                <Icon size={16} />
                <b>{title}</b>
                <span>{copy}</span>
              </div>
            ))}
          </div>
          <small>
            Coverage, route availability and transit times are subject to
            confirmation by Zenith.
          </small>
        </div>
        <NetworkCoverageVisual />
      </div>
    </section>
  );
}

export function MetricsSection() {
  return (
    <section className="section metrics" id="why-zenith">
      <div className="container">
        <div className="section-head">
          <Eyebrow dark>Why Zenith Logistics</Eyebrow>
          <h2>Confidence comes from clear capabilities.</h2>
          <p>
            Explore the service strengths that can support your logistics
            planning. Ask the team about the right solution for your cargo and
            route.
          </p>
        </div>
        <div className="metric-grid">
          <div>
            <b>End-to-end</b>
            <span>Connected logistics services</span>
          </div>
          <div>
            <b>Multimodal</b>
            <span>Air, ocean and road options</span>
          </div>
          <div>
            <b>B2B-focused</b>
            <span>Business logistics requirements</span>
          </div>
          <div>
            <b>Chennai</b>
            <span>Zenith headquarters</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section section-white process-section">
      <div className="container">
        <div className="section-head">
          <Eyebrow>How to get started</Eyebrow>
          <h2>From requirement to a conversation in four steps.</h2>
          <p>
            No account creation or online booking is required. Share the basics
            and connect directly with Zenith.
          </p>
        </div>
        <div className="process-flow">
          {processSteps.map(({ num, title, copy, icon: Icon }) => (
            <article className="process-card" key={num}>
              <div className="process-top">
                <span>{num}</span>
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteSection({ selectedService }: { selectedService: string }) {
  return (
    <section className="section quote-section" id="quote">
      <div className="container">
        <div className="section-head">
          <Eyebrow>Start a business conversation</Eyebrow>
          <h2>Tell us what you need to move.</h2>
          <p>
            Share a few details to prepare a structured enquiry. Your
            information is not stored on this website; you will review and send
            it to Zenith through WhatsApp.
          </p>
        </div>
        <div className="quote-layout">
          <aside className="quote-aside">
            <Eyebrow dark>Request a tailored quote</Eyebrow>
            <div className="aside-logo">
              <img src="/images/zenith-3d-logo.png" alt="" />
            </div>
            <h3>Get the right logistics conversation started.</h3>
            <p>
              Pricing depends on the route, cargo characteristics, service level
              and other operational factors. Zenith's team will review your
              details and provide a suitable response.
            </p>
            <ul>
              <li>
                <Check size={15} />
                No customer account required
              </li>
              <li>
                <Check size={15} />
                No payment or booking on this website
              </li>
              <li>
                <Check size={15} />
                Enquiry sent only when you choose WhatsApp
              </li>
            </ul>
          </aside>
          <QuoteForm selectedService={selectedService} />
        </div>
      </div>
    </section>
  );
}

export function FaqSection({
  openFaq,
  setOpenFaq,
}: {
  openFaq: number | null;
  setOpenFaq: (index: number | null) => void;
}) {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="section-head">
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2>Useful details before you reach out.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <div
              className={"faq-item " + (openFaq === index ? "faq-open" : "")}
              key={question}
            >
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                {question}
                <ChevronDown size={18} />
              </button>
              <div className="faq-answer">{answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-band">
          <div>
            <Eyebrow dark>Let's move your business forward</Eyebrow>
            <h2>Have a logistics requirement? Let's talk.</h2>
            <p>
              Share your shipment details and connect with the Zenith team
              directly.
            </p>
          </div>
          <button className="button button-light" onClick={onQuote}>
            Request a Callback <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function ZenithFooter() {
  return (
    <footer id="contact">
      <div className="container footer-container-wide">
        <div className="footer-grid footer-grid-contact">
          <div>
            <Brand dark />
            <p className="footer-intro">
              Connected logistics services for businesses looking for reliable
              freight, storage, customs and distribution support.
            </p>
            <div className="footer-social-block">
              <h4>Follow Zenith</h4>
              <div className="footer-socials">
                <a href="https://www.linkedin.com/company/zenithlogistics/" target="_blank" rel="noreferrer" aria-label="Follow Zenith Logistics on LinkedIn">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0h.01Z" /></svg>
                  <span>LinkedIn</span>
                </a>
                <a href="https://www.instagram.com/zenithlog" target="_blank" rel="noreferrer" aria-label="Follow Zenith Logistics on Instagram">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#network">Network</a>
            <a href="#why-zenith">Why Zenith</a>
          </div>
          <div>
            <h4>Get started</h4>
            <a href="#quote">Request a Quote</a>
            <a href="#quote">Request a Callback</a>
            <a
              href={"https://wa.me/" + WHATSAPP_NUMBER}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Zenith
            </a>
          </div>
          <div className="footer-contact-panel">
            <div className="footer-contact-info">
              <h4>Contact us</h4>
              <strong>Zenith Logistics</strong>
              <span>
                <MapPin size={13} />
                No: 16/13, 1st Floor, Nobel 1st Street, Alandur, Chennai - 600
                016.
              </span>
              <a href="tel:+918438185811">
                <Phone size={13} />
                +91 84381 85811
              </a>
              <a href="mailto:contact@zenithlogistics.in">
                <Mail size={13} />
                contact@zenithlogistics.in
              </a>
              <span>Mon – Sat: 9 am – 7 pm, Sunday: CLOSED</span>
            </div>
            <OfficeMap />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Zenith Logistics. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=Hello%20Zenith%20Logistics%2C%20I%20would%20like%20to%20discuss%20a%20logistics%20requirement."
      }
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Zenith Logistics on WhatsApp"
    >
      <img className="whatsapp-icon-image" src="/images/whatsapp-icon.svg" alt="" />
    </a>
  );
}
