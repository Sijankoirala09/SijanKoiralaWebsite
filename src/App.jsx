import { useEffect, useMemo, useRef, useState } from "react";
import { Arrow, Chevron, MoonIcon, SunIcon } from "./components/Icons.jsx";
import { NepalClock } from "./components/NepalClock.jsx";
import { ProjectDialog } from "./components/ProjectDialog.jsx";
import { previews } from "./components/ProjectPreviews.jsx";
import { Sculpture } from "./components/Sculpture.jsx";
import { getContent, socialLinks } from "./content.js";

const NEPALI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
const formatCount = (num, lang) =>
  lang === "ne"
    ? String(num).replace(/\d/g, (d) => NEPALI_DIGITS[Number(d)])
    : String(num);

function App() {
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [copyStatus, setCopyStatus] = useState("idle");
  const [activeSection, setActiveSection] = useState("");
  const copyTimer = useRef(null);

  const content = useMemo(() => getContent(lang), [lang]);
  const {
    meta,
    siteProfile,
    navLinks,
    heroContent,
    aboutContent,
    projects,
    processSteps,
    services,
    faqs,
    contactContent,
    ui,
  } = content;

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  // Sync saved/system preferences after hydration so SSR HTML matches first render
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      } else {
        const attrTheme = document.documentElement.getAttribute("data-theme");
        if (attrTheme === "dark" || attrTheme === "light") {
          setTheme(attrTheme);
        } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
          setTheme("dark");
        }
      }

      const savedLang = localStorage.getItem("lang");
      if (savedLang === "en" || savedLang === "ne") {
        setLang(savedLang);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "dark" ? "#07101e" : "#f7faff",
      );
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta.title;
  }, [lang, meta.title]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const selectLanguage = (nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("lang", nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  const filterCategories = useMemo(() => {
    const groups = [];
    const seen = new Set();
    for (const p of projects) {
      if (!seen.has(p.filterKey)) {
        seen.add(p.filterKey);
        groups.push({ key: p.filterKey, label: p.filterGroup });
      }
    }
    return [{ key: "all", label: ui.work.allLabel }, ...groups];
  }, [projects, ui.work.allLabel]);

  const visibleProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((p) => p.filterKey === activeFilter),
    [activeFilter, projects],
  );

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId],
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
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus("idle"), 3500);
  };

  const copyLabel =
    copyStatus === "copied"
      ? ui.contact.emailCopied
      : copyStatus === "error"
        ? ui.contact.copyFallback
        : ui.contact.copyEmail;

  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>

      <header className="site-header">
        <div className="header-inner page-width">
          <a
            className="wordmark"
            href="#top"
            aria-label={ui.homeAriaLabel}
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
            aria-label={ui.mainNavLabel}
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
              {ui.navContact}
            </a>
          </nav>
          <div className="header-controls">
            <div
              className="lang-toggle"
              role="group"
              aria-label={ui.langGroupLabel}
            >
              <button
                type="button"
                className={lang === "en" ? "lang-btn is-active" : "lang-btn"}
                aria-pressed={lang === "en"}
                aria-label="English"
                onClick={() => selectLanguage("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "ne" ? "lang-btn is-active" : "lang-btn"}
                aria-pressed={lang === "ne"}
                aria-label="नेपाली"
                onClick={() => selectLanguage("ne")}
              >
                ने
              </button>
            </div>
            <button
              type="button"
              className="theme-toggle"
              aria-label={theme === "dark" ? ui.switchToLight : ui.switchToDark}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? ui.switchToLight : ui.switchToDark}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <SunIcon className="theme-icon" />
              ) : (
                <MoonIcon className="theme-icon" />
              )}
            </button>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="navigation"
            aria-label={menuOpen ? ui.closeNav : ui.openNav}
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
              <NepalClock lang={lang} />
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
              <div className="hero-socials" aria-label={ui.socialProfilesLabel}>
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
            <Sculpture lang={lang} theme={theme} />
          </div>
          <dl
            className="hero-highlights"
            aria-label={ui.portfolioHighlightsLabel}
          >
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

            <div className="stack-grid" aria-label={ui.coreToolsLabel}>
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
              <span className="eyebrow">{ui.work.eyebrow}</span>
              <h2 id="work-title">
                {ui.work.titleLead}{" "}
                <span className="muted-heading">{ui.work.titleMuted}</span>
              </h2>
            </div>
            <p>{ui.work.description}</p>
          </div>
          <div
            className="work-filters"
            role="group"
            aria-label={ui.work.filterGroupLabel}
          >
            {filterCategories.map((category) => {
              const count =
                category.key === "all"
                  ? projects.length
                  : projects.filter((p) => p.filterKey === category.key).length;
              return (
                <button
                  key={category.key}
                  type="button"
                  className={
                    activeFilter === category.key
                      ? "filter-pill is-active"
                      : "filter-pill"
                  }
                  aria-pressed={activeFilter === category.key}
                  onClick={() => setActiveFilter(category.key)}
                >
                  <span>{category.label}</span>
                  <span className="filter-count">
                    {formatCount(count, lang)}
                  </span>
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
                    onClick={() => setActiveProjectId(project.id)}
                    aria-label={`${ui.work.explorePrefix}${project.title}`}
                  >
                    <Preview lang={lang} />
                    <span className="project-hover">
                      {ui.work.interactivePreview} <Arrow diagonal />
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
                          onClick={() => setActiveProjectId(project.id)}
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
                      aria-label={`${ui.work.readAboutPrefix}${project.title}`}
                      onClick={() => setActiveProjectId(project.id)}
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
            {ui.work.githubCta} <Chevron />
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
                <span className="eyebrow">{ui.services.eyebrow}</span>
                <h2 id="services-title">
                  {ui.services.titleLead}{" "}
                  <span className="muted-heading">
                    {ui.services.titleMuted}
                  </span>
                </h2>
              </div>
              <p>{ui.services.description}</p>
            </div>

            <ol
              className="process-ribbon"
              aria-label={ui.services.processAriaLabel}
            >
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
                    <span className="service-number">
                      {formatCount(`0${index + 1}`, lang)}
                    </span>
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
                        <span>
                          {ui.services.bestForLabel} {service.bestFor}
                        </span>
                        <span>
                          {ui.services.typicalPaceLabel}{" "}
                          {service.typicalTimeline}
                        </span>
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
              <span className="eyebrow">{ui.faq.eyebrow}</span>
              <h2 id="faq-title">
                {ui.faq.titleLead}{" "}
                <span className="muted-heading">{ui.faq.titleMuted}</span>
              </h2>
              <p>{ui.faq.description}</p>
              <a href="#contact" className="apple-link">
                {ui.faq.cta} <Chevron />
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
                    {ui.contact.localTimeLabel}{" "}
                    <NepalClock className="contact-clock" lang={lang} />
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
                  <span aria-live="polite">{copyLabel}</span>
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
          <a className="back-top" href="#top" aria-label={ui.footer.backToTop}>
            ↑
          </a>
        </div>
      </footer>

      {activeProject && (
        <ProjectDialog
          project={activeProject}
          lang={lang}
          onClose={() => setActiveProjectId(null)}
        />
      )}
    </>
  );
}

export default App;
