import { useEffect, useMemo, useRef, useState } from "react";
import { Arrow, Chevron } from "./components/Icons.jsx";
import { NepalClock } from "./components/NepalClock.jsx";
import { ProjectDialog } from "./components/ProjectDialog.jsx";
import { previews } from "./components/ProjectPreviews.jsx";
import { Sculpture } from "./components/Sculpture.jsx";
import {
  aboutContent,
  contactContent,
  faqs,
  heroContent,
  navLinks,
  processSteps,
  projects,
  services,
  siteProfile,
  socialLinks,
} from "./content.js";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [copyState, setCopyState] = useState("Copy email");
  const [activeSection, setActiveSection] = useState("");
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const filterCategories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.filterGroup))],
    [],
  );

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((p) => p.filterGroup === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -45% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        document.querySelector(".menu-toggle")?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", close);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopyState("Email copied ✓");
    } catch {
      setCopyState("Use the email link ↗");
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState("Copy email"), 3500);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner page-width">
          <a
            className="wordmark"
            href="#top"
            aria-label={`${siteProfile.name} home`}
          >
            <img
              className="brand-avatar"
              src={siteProfile.portrait.src}
              alt=""
              width="32"
              height="32"
            />
            <span>{siteProfile.wordmark}</span>
          </a>
          <span className="header-role">{siteProfile.role}</span>
          <nav
            id="navigation"
            className={menuOpen ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="nav-contact"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let’s talk
            </a>
          </nav>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main id="main">
        <section
          className="hero page-width"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-topline">
            <span className="availability-pill">
              <i className="status-dot" /> {siteProfile.availability}
            </span>
            <span className="location-meta">
              {siteProfile.location} <span aria-hidden="true">·</span>{" "}
              <NepalClock />
            </span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              <span className="hero-intro">{heroContent.intro}</span>
              <h1 id="hero-title">
                {heroContent.titleTop}
                <br />
                <span>{heroContent.titleAccent}</span>
              </h1>
              <p className="hero-description">
                {heroContent.descriptionLead}
                <em>{heroContent.descriptionEmphasis}</em>
                {heroContent.descriptionTail}
              </p>
              <div className="hero-actions">
                <a href={heroContent.primaryCta.href} className="primary-pill">
                  {heroContent.primaryCta.label}
                </a>
                <a href={heroContent.secondaryCta.href} className="apple-link">
                  {heroContent.secondaryCta.label} <Chevron />
                </a>
              </div>
              <div className="hero-socials" aria-label="Social profiles">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <Arrow diagonal />
                  </a>
                ))}
              </div>
            </div>
            <Sculpture />
          </div>
          <dl className="hero-highlights" aria-label="Portfolio highlights">
            {heroContent.highlights.map((item) => (
              <div className="highlight-card" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="page-width">
            <div className="about-inner">
              <div className="about-photo">
                <div className="photo-frame">
                  <img
                    src={siteProfile.portrait.src}
                    width={siteProfile.portrait.width}
                    height={siteProfile.portrait.height}
                    alt={siteProfile.portrait.alt}
                  />
                </div>
                <div className="photo-caption">
                  <span>{siteProfile.name}</span>
                  <span>{siteProfile.location}</span>
                </div>
              </div>
              <div className="about-copy">
                <span className="eyebrow">{aboutContent.eyebrow}</span>
                <h2 id="about-title">
                  {aboutContent.titleTop}
                  <br />
                  <span className="muted-heading">
                    {aboutContent.titleMuted}
                  </span>
                </h2>
                <p className="about-lead">{aboutContent.lead}</p>
                {aboutContent.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="about-signoff">
                  <span className="signature">{siteProfile.firstName}.</span>
                  <span>{siteProfile.signoff}</span>
                </div>
              </div>
            </div>

            <div className="stack-grid" aria-label="Core tools and capabilities">
              {aboutContent.skillGroups.map((group) => (
                <article className="stack-card" key={group.category}>
                  <h3>{group.category}</h3>
                  <div className="stack-pills">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="work-section page-width section-space"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">Selected Explorations</span>
              <h2 id="work-title">
                Pixels with{" "}
                <span className="muted-heading">a point of view.</span>
              </h2>
            </div>
            <p>
              Interface concepts exploring systems, sound, and everyday objects.
              Click any card to try its interactive preview.
            </p>
          </div>
          <div
            className="work-filters"
            role="group"
            aria-label="Filter explorations by category"
          >
            {filterCategories.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((p) => p.filterGroup === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  className={
                    activeFilter === category
                      ? "filter-pill is-active"
                      : "filter-pill"
                  }
                  aria-pressed={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => {
              const Preview = previews[project.id];
              const isFeatureWide =
                project.id === "verve" || visibleProjects.length === 1;
              return (
                <article
                  key={project.id}
                  className={`project project-${project.id}${isFeatureWide ? " is-wide" : ""}`}
                >
                  <button
                    type="button"
                    className="project-open"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Explore ${project.title}`}
                  >
                    <Preview />
                    <span className="project-hover">
                      Interactive preview <Arrow diagonal />
                    </span>
                  </button>
                  <div className="project-info">
                    <div>
                      <span className="project-number">
                        {project.number} · {project.role}
                      </span>
                      <h3>
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p>{project.subtitle}</p>
                      <div className="project-card-tags">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="project-arrow"
                      aria-label={`Read about ${project.title}`}
                      onClick={() => setActiveProject(project)}
                    >
                      <Arrow diagonal />
                    </button>
                  </div>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>
                      {project.year} · {project.status}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          <a
            className="apple-link github-link"
            href={socialLinks[0].href}
            target="_blank"
            rel="noreferrer"
          >
            More under the hood on GitHub <Chevron />
          </a>
        </section>

        <section
          className="services-section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="page-width">
            <div className="section-heading">
              <div>
                <span className="eyebrow">How I work &amp; what I do</span>
                <h2 id="services-title">
                  From “what if”{" "}
                  <span className="muted-heading">to live on the web.</span>
                </h2>
              </div>
              <p>
                A clear, collaborative workflow to turn an idea or design into a
                fast, refined website.
              </p>
            </div>

            <ol className="process-ribbon" aria-label="Working process">
              {processSteps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                </li>
              ))}
            </ol>

            <div className="services-list">
              {services.map((service, index) => (
                <details
                  className="service"
                  key={service.title}
                  open={index === 0}
                >
                  <summary>
                    <span className="service-number">0{index + 1}</span>
                    <h3>{service.title}</h3>
                    <span className="service-category">{service.category}</span>
                    <span className="service-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="service-content">
                    <div>
                      <p>{service.description}</p>
                      <div className="service-meta-pills">
                        <span>Best for: {service.bestFor}</span>
                        <span>Typical pace: {service.typicalTimeline}</span>
                      </div>
                    </div>
                    <ul>
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          className="faq-section page-width section-space"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div className="faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">Questions &amp; Answers</span>
              <h2 id="faq-title">
                Good to know{" "}
                <span className="muted-heading">before we start.</span>
              </h2>
              <p>
                A quick overview of how I collaborate, what I build, and what to
                expect when working together.
              </p>
              <a href="#contact" className="apple-link">
                Ask something directly <Chevron />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details
                  className="faq-item"
                  key={faq.question}
                  open={index === 0}
                >
                  <summary>
                    <span>{faq.question}</span>
                    <span className="service-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-width">
            <div className="contact-top">
              <span className="eyebrow">{contactContent.eyebrow}</span>
              <span>
                <i className="status-dot" /> {contactContent.statusLabel}
              </span>
            </div>
            <a
              className="contact-heading"
              href={`mailto:${siteProfile.email}`}
            >
              <h2 id="contact-title">
                {contactContent.headingTop}
                <br />
                <span>{contactContent.headingMuted}</span>
              </h2>
              <Arrow diagonal />
            </a>
            <div className="contact-bottom">
              <div>
                <p>
                  {contactContent.descriptionLine1}
                  <br />
                  {contactContent.descriptionLine2}
                </p>
                <div className="contact-meta-row">
                  <span>{contactContent.responseNote}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Local time: <NepalClock className="contact-clock" />
                  </span>
                </div>
              </div>
              <div className="email-block">
                <a href={`mailto:${siteProfile.email}`}>
                  {siteProfile.email} <Arrow diagonal />
                </a>
                <button type="button" onClick={copyEmail}>
                  <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <rect
                      x="6"
                      y="6"
                      width="9"
                      height="9"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M11 3H4.5A1.5 1.5 0 0 0 3 4.5V11"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span aria-live="polite">{copyState}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="footer-brand" href="#top">
            {siteProfile.wordmark}
          </a>
          <span className="footer-credit">{siteProfile.copyright}</span>
          <div className="social-links">
            {socialLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <Arrow diagonal />
              </a>
            ))}
          </div>
          <a className="back-top" href="#top" aria-label="Back to top">
            ↑
          </a>
        </div>
      </footer>

      {activeProject && (
        <ProjectDialog
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}

export default App;
