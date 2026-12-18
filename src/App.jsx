import { useEffect, useState } from "react";

const TELEGRAM_BOT_URL = "YOUR_OFFICIAL_TELEGRAM_BOT_URL";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
];

const features = [
  {
    number: "01",
    icon: "↗",
    title: "Simple Access",
    description: "Access the ValoraSwap experience directly through Telegram.",
  },
  {
    number: "02",
    icon: "◌",
    title: "User-Friendly Experience",
    description: "A straightforward interface designed with simplicity in mind.",
  },
  {
    number: "03",
    icon: "✳",
    title: "Modern Ecosystem",
    description: "A project built around a modern digital asset experience.",
  },
  {
    number: "04",
    icon: "⌁",
    title: "Convenient Interaction",
    description: "Discover the project through an accessible Telegram-based experience.",
  },
];

const steps = [
  {
    number: "01",
    title: "Visit ValoraSwap",
    description: "Explore the official website and learn about the project.",
  },
  {
    number: "02",
    title: "Open Telegram",
    description: "Use a ValoraSwap button to access the official Telegram bot.",
  },
  {
    number: "03",
    title: "Explore the Experience",
    description: "Continue through the Telegram bot interface.",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function Brand({ footer = false }) {
  return (
    <a
      className={`brand${footer ? " brand-footer" : ""}`}
      href="#home"
      aria-label="ValoraSwap home"
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M5 8h6l5 16 5-16h6l-7.5 19h-7L5 8Z" fill="currentColor" />
        </svg>
      </span>
      <span>valora<span className="brand-accent">swap</span></span>
    </a>
  );
}

function TelegramLink({ children, className = "", onClick }) {
  return (
    <a
      className={className}
      href={TELEGRAM_BOT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      {children}
    </a>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Main navigation">
        <Brand />
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <div
          className={`nav-content${menuOpen ? " nav-content-open" : ""}`}
          id="primary-navigation"
        >
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
          <TelegramLink
            className="button button-small button-outline"
            onClick={() => setMenuOpen(false)}
          >
            Launch Telegram Bot <ArrowIcon diagonal />
          </TelegramLink>
        </div>
      </nav>
    </header>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="art-glow" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbit-dot dot-one" />
      <div className="orbit-dot dot-two" />
      <div className="art-core">
        <div className="core-ring">
          <svg viewBox="0 0 120 120" fill="none">
            <path
              d="M19 30h25l16 48 16-48h25L77 91H43L19 30Z"
              fill="url(#core-gradient)"
            />
            <defs>
              <linearGradient id="core-gradient" x1="24" y1="27" x2="96" y2="88">
                <stop stopColor="#55D1FF" />
                <stop offset=".52" stopColor="#4985FF" />
                <stop offset="1" stopColor="#A477FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <span className="art-label label-top">DIGITAL ASSETS</span>
      <span className="art-label label-bottom">A NEW WAY TO EXPLORE</span>
      <span className="art-cross cross-one">+</span>
      <span className="art-cross cross-two">+</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-anchor" id="home">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-inner shell">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="eyebrow-dot" /> THE FUTURE, WITHIN REACH</div>
          <h1>
            Swap Smarter.
            <br />
            Move <span className="gradient-text">Faster.</span>
          </h1>
          <p>
            Discover a smarter way to explore digital asset swapping with
            ValoraSwap.
          </p>
          <div className="hero-actions">
            <TelegramLink className="button button-primary">
              Launch ValoraSwap Bot <ArrowIcon diagonal />
            </TelegramLink>
            <a className="button button-quiet" href="#features">
              Explore features <ArrowIcon />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="footnote-line" />
            YOUR ENTRY POINT TO VALORASWAP
          </div>
        </div>
        <div className="hero-visual reveal reveal-delay">
          <HeroArtwork />
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-cue-line" />
        Scroll to explore
      </a>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading reveal${centered ? " text-center" : ""}`}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="about-section section-anchor" id="about">
      <div className="shell about-grid">
        <SectionHeading eyebrow="A CLEARER WAY IN" title="What is ValoraSwap?" />
        <div className="about-copy reveal reveal-delay">
          <p>
            ValoraSwap is a project designed to provide users with a simple and
            accessible entry point to its digital asset swapping experience
            through Telegram.
          </p>
          <a className="text-link" href="#how-it-works">
            Get to know the project <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="about-rule shell" aria-hidden="true">
        <span />
      </div>
      <div className="shell about-note reveal">
        <div className="note-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z" />
            <path d="m8.5 12 2.2 2.2 4.8-4.8" />
          </svg>
        </div>
        <p>One project. A simple place to start.</p>
        <span>EXPLORE AT YOUR OWN PACE</span>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features-section section-anchor" id="features">
      <div className="shell">
        <SectionHeading
          eyebrow="THE VALORASWAP APPROACH"
          title="Made to feel effortless."
          description="A simple, accessible way to discover the ValoraSwap experience."
          centered
        />
        <div className="feature-grid">
          {features.map((feature, index) => (
            <article
              className={`feature-card reveal${index % 2 ? " reveal-delay" : ""}`}
              key={feature.number}
            >
              <div className="feature-topline">
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <span className="feature-card-glint" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="steps-section section-anchor" id="how-it-works">
      <div className="shell">
        <SectionHeading
          eyebrow="YOUR NEXT STEPS"
          title="Three steps to get started."
          description="A clear path from discovery to the Telegram experience."
          centered
        />
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card reveal" key={step.number}>
              <div className="step-marker">
                <span>{step.number}</span>
                {index < steps.length - 1 && <i aria-hidden="true" />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="shell">
        <div className="cta-panel reveal">
          <div className="cta-orb cta-orb-one" aria-hidden="true" />
          <div className="cta-orb cta-orb-two" aria-hidden="true" />
          <div className="cta-content">
            <span className="section-eyebrow">THE NEXT MOVE IS YOURS</span>
            <h2>Ready to Explore<br />ValoraSwap?</h2>
            <p>Your next step starts here.</p>
            <TelegramLink className="button button-light">
              Open Telegram Bot <ArrowIcon diagonal />
            </TelegramLink>
          </div>
          <div className="cta-mark" aria-hidden="true">
            <svg viewBox="0 0 150 150" fill="none">
              <path d="M23 39h28l24 72 24-72h28l-36 91H59L23 39Z" fill="url(#cta-gradient)" />
              <defs>
                <linearGradient id="cta-gradient" x1="26" y1="37" x2="126" y2="126">
                  <stop stopColor="#B9F0FF" />
                  <stop offset="1" stopColor="#849CFF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-about">
            <Brand footer />
            <p>A simple entry point to the ValoraSwap experience.</p>
          </div>
          <div className="footer-nav-wrap">
            <div className="footer-nav-group">
              <span className="footer-label">EXPLORE</span>
              <div className="footer-nav">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href}>{item.label}</a>
                ))}
              </div>
            </div>
            <div className="footer-nav-group">
              <span className="footer-label">CONNECT</span>
              <TelegramLink className="footer-link">
                Telegram <ArrowIcon diagonal />
              </TelegramLink>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ValoraSwap. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

export default App;
