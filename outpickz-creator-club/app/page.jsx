"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ChevronRight, FilePenLine, UsersRound, Gift, CirclePlay,
  ChartNoAxesCombined, Megaphone, Handshake, Star, Check, Mail, Menu, X,
  Instagram, Facebook, Youtube, Video, ExternalLink
} from "lucide-react";

const steps = [
  { Icon: FilePenLine, title: "Apply to Join", description: "Fill out a simple application form." },
  { Icon: UsersRound, title: "Profile Review", description: "Our team reviews your profile and content." },
  { Icon: Gift, title: "Receive Products", description: "If selected, you'll receive products from Outpickz." },
  { Icon: CirclePlay, title: "Create & Share", description: "Create content on your social platforms." },
  { Icon: ChartNoAxesCombined, title: "Grow Together", description: "Build your audience and unlock future paid collaborations." },
];

const benefits = [
  { Icon: Gift, text: "Free products for content creation" },
  { Icon: Megaphone, text: "Exposure through Outpickz platform" },
  { Icon: Handshake, text: "Opportunity for long-term partnerships" },
  { Icon: Star, text: "Chance to get paid collaborations in future" },
];

const expectations = [
  "Creative and engaging content",
  "Timely delivery of posts/reels",
  "Authentic reviews and presentation",
  "Willingness to collaborate on a barter basis",
];

const faqs = [
  ["What is a barter collaboration?", "Creators receive selected products from Outpickz in exchange for content such as reels, posts and reviews."],
  ["Who can apply?", "Influencers, students, small creators, and anyone passionate about creating engaging content can apply."],
  ["What happens after I apply?", "Our team reviews your profile and will contact you if you're selected for a collaboration."],
];

const footerGroups = [
  { heading: "Important Links", links: [
    ["About us", "/about-us"], ["Track your shipment", "/track-order"], ["Cart", "/cart"], ["Blogs", "/blogs"], ["Dropshipping", "/dropshipping"]
  ] },
  { heading: "Help & Support", links: [
    ["Return and Exchange Policy", "/return-policy"], ["Privacy Policy", "/privacy-policy"], ["Terms and Conditions", "/terms-and-conditions"], ["Shipping and Delivery", "/shipping-policy"], ["Support", "/support"]
  ] },
];

// Set these values in .env.local to connect the existing Outpickz website.
const storeUrl = (process.env.NEXT_PUBLIC_STORE_URL || "").replace(/\/$/, "");
const applicationUrl = process.env.NEXT_PUBLIC_APPLICATION_URL;
const email = "contactoutpickz@gmail.com";
const socials = [
  { Icon: Facebook, name: "Facebook", url: process.env.NEXT_PUBLIC_FACEBOOK_URL },
  { Icon: Instagram, name: "Instagram", url: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
  { Icon: Youtube, name: "YouTube", url: process.env.NEXT_PUBLIC_YOUTUBE_URL },
];

function Logo() {
  return <a className="brand" href={storeUrl || "#overview"} aria-label="Outpickz home">
    <Image src="/images/logo.webp" width={172} height={54} alt="OUTPICKZ" priority />
  </a>;
}

function SectionHeading({ children, id }) {
  return <div className="section-heading"><span aria-hidden="true" /><h2 id={id}>{children}</h2><span aria-hidden="true" /></div>;
}

export default function CreatorClub() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("overview");
  const [faqOpen, setFaqOpen] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const application = useRef(null);
  const faqDialog = useRef(null);

  useEffect(() => {
    const ids = ["overview", "about", "benefits"];
    const onScroll = () => {
      const current = [...ids].reverse().find(id => document.getElementById(id)?.getBoundingClientRect().top <= 150);
      setActive(current || "overview");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openApplication() {
    setMobileOpen(false);
    if (applicationUrl) {
      window.location.assign(applicationUrl);
      return;
    }
    setDraftOpened(false);
    application.current?.showModal();
  }

  function showFaq() {
    setMobileOpen(false);
    setFaqOpen(true);
    faqDialog.current?.showModal();
  }

  function submitApplication(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      "Hello Outpickz team,", "", "I would like to apply for the Creator Club.", "",
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Platform: " + data.get("platform"),
      "Profile URL: " + data.get("profile"),
      "About me: " + data.get("message"),
    ].join("\n");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Creator Club application") + "&body=" + encodeURIComponent(body);
    setDraftOpened(true);
  }

  return <>
    <header className="site-header">
      <div className="nav-container">
        <Logo />
        <button className="menu-toggle" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="main-nav" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={mobileOpen ? "navigation is-open" : "navigation"}>
          {[["overview", "Overview"], ["about", "About the Club"], ["benefits", "Benefits"]].map(([id, label]) =>
            <a href={"#" + id} key={id} className={active === id ? "nav-link active" : "nav-link"} onClick={() => { setActive(id); setMobileOpen(false); }}>{label}</a>
          )}
          <button className="nav-link" onClick={showFaq}>FAQs</button>
          <button className="button primary mobile-apply" onClick={openApplication}>Apply Now <ArrowRight size={17} /></button>
        </nav>
        <button className="button primary header-apply" onClick={openApplication}>Apply Now <ArrowRight size={17} /></button>
      </div>
    </header>

    <main id="overview">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-photo">
          <Image src="/images/creator-desk.webp" alt="A bright creator studio with ring light, laptop and blush pink headphones" fill priority sizes="(max-width: 700px) 100vw, 57vw" />
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">The OUTPICKZ Creator Club</p>
            <h1 id="hero-heading">Create, Collaborate,<br className="desktop-break" /> Grow with Outpickz.</h1>
            <p className="hero-description">Join the Outpickz Creator Club and turn your creativity into exciting brand collaborations.</p>
            <div className="hero-actions">
              <button className="button primary" onClick={openApplication}>Join the Creator Club <ArrowRight size={18} /></button>
              <a className="button secondary" href="#about">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      <div className="page-container">
        <section id="about" className="about-panel" aria-labelledby="about-heading">
          <h2 id="about-heading">What is Outpickz<br /> Creator Club?</h2>
          <div className="about-divider" />
          <p>It's a collaboration program where creators receive products from Outpickz in exchange for content like reels, posts, and reviews. It’s a great opportunity to build your portfolio while working with a growing brand.</p>
          <div className="about-decoration" aria-hidden="true"><Video strokeWidth={1.25} /></div>
        </section>

        <section className="process section-space" id="how-it-works" aria-labelledby="process-heading">
          <SectionHeading id="process-heading">How It Works</SectionHeading>
          <ol className="steps">
            {steps.map(({ Icon, title, description }, index) =>
              <li className="step" key={title}>
                <div className="step-icon"><Icon size={39} strokeWidth={1.55} aria-hidden="true" /></div>
                {index < steps.length - 1 && <ArrowRight className="step-arrow" size={18} strokeWidth={1.5} aria-hidden="true" />}
                <h3>{title}</h3><p>{description}</p>
              </li>
            )}
          </ol>
        </section>

        <section id="benefits" className="benefits section-space" aria-labelledby="benefits-heading">
          <SectionHeading id="benefits-heading">What You Get</SectionHeading>
          <div className="benefits-grid">
            {benefits.map(({ Icon, text }) => <article className="benefit-card" key={text}><Icon size={44} strokeWidth={1.45} aria-hidden="true" /><p>{text}</p></article>)}
          </div>
        </section>

        <section className="who-section" aria-labelledby="who-heading">
          <div className="who-photo"><Image src="/images/creator-camera.webp" alt="Camera mounted on a tripod in a bright creator studio" fill sizes="(max-width: 700px) 100vw, 43vw" /></div>
          <div className="who-copy"><h2 id="who-heading">Who Can Join?</h2><p>Anyone who creates content — influencers, students, small creators, or anyone passionate about content creation. If you can create engaging content, you can be part of Outpickz Creator Club.</p></div>
        </section>

        <section className="expect-section section-space" aria-labelledby="expect-heading">
          <SectionHeading id="expect-heading">What We Expect</SectionHeading>
          <div className="expect-content">
            <ul>{expectations.map(item => <li key={item}><span className="check"><Check size={20} strokeWidth={2.4} aria-hidden="true" /></span>{item}</li>)}</ul>
            <div className="plant-image" aria-hidden="true"><Image src="/images/creator-plant.webp" alt="" fill sizes="30vw" /></div>
          </div>
        </section>

        <section id="apply" className="apply-panel" aria-labelledby="apply-heading">
          <div><h2 id="apply-heading">How to Apply</h2><p>Fill out the application form below. Our team will review your profile and contact you if you're selected for collaboration.</p></div>
          <button className="button primary" onClick={openApplication}>Apply Now <ArrowRight size={19} /></button>
        </section>
      </div>
    </main>

    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand"><Logo /><p>Build your business. We'll handle the rest.</p>
          <div className="socials">{socials.map(({ Icon, name, url }) => url ? <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={20} /></a> : <span title={name + " — link not configured"} key={name} aria-label={name}><Icon size={20} /></span>)}</div>
        </div>
        {footerGroups.map(group => <div className="footer-group" key={group.heading}><h3>{group.heading}</h3><ul>{group.links.map(([label, route]) => <li key={label}><a href={storeUrl + route}><ChevronRight size={14} />{label}</a></li>)}</ul></div>)}
        <div className="footer-contact"><h3>Contact Us</h3><a href={"mailto:" + email}><Mail size={18} />{email}</a></div>
      </div>
      <div className="copyright">Copyright © {new Date().getFullYear()} OUTPICKZ PRIVATE LIMITED. All Rights Reserved</div>
    </footer>

    <dialog className="modal" ref={application} aria-labelledby="application-title" onClick={event => { if (event.target === event.currentTarget) application.current.close(); }}>
      <div className="modal-content">
        <button className="close-modal" onClick={() => application.current.close()} aria-label="Close application"><X size={22} /></button>
        <h2 id="application-title">Join the Creator Club</h2>
        <p>Tell us a little about yourself and your content.</p>
        <form onSubmit={submitApplication} className="application-form">
          <label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <label>Content platform<select name="platform" required defaultValue=""><option disabled value="">Choose a platform</option><option>Instagram</option><option>YouTube</option><option>Facebook</option><option>Other</option></select></label>
          <label>Social profile URL<input type="url" name="profile" required placeholder="https://..." /></label>
          <label>About your content<textarea name="message" rows="3" placeholder="Tell us about your content and audience" /></label>
          <p className="form-note">This opens a draft in your email app. Review and send it yourself to submit the application.</p>
          <button type="submit" className="button primary">Open email draft <ExternalLink size={16} /></button>
          {draftOpened && <p className="form-note" role="status">If your email app opened, please review the draft and send it. You can also contact {email} directly.</p>}
        </form>
      </div>
    </dialog>

    <dialog className="modal" ref={faqDialog} aria-labelledby="faq-title" onClose={() => setFaqOpen(false)} onClick={event => { if (event.target === event.currentTarget) faqDialog.current.close(); }}>
      <div className="modal-content">
        <button className="close-modal" onClick={() => faqDialog.current.close()} aria-label="Close FAQs"><X size={22} /></button>
        <h2 id="faq-title">Frequently Asked Questions</h2>
        {faqOpen && <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>}
      </div>
    </dialog>
  </>;
}
