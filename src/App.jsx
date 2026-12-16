import { useEffect, useMemo, useRef, useState } from "react";
import {
  aboutContent,
  contactContent,
  disciplines,
  faqs,
  heroContent,
  navLinks,
  processSteps,
  projects,
  services,
  siteProfile,
  skillGroups,
  socialLinks,
} from "./content.js";

const Arrow = ({ diagonal = false, className = "", ...props }) => (
  <svg
    className={`arrow ${className}`}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <path
      d={diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14m-5-5 5 5-5 5"}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Chevron = ({ className = "" }) => (
  <svg
    className={`chevron ${className}`}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 3.5 10.5 8 6 12.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Asterisk({ className = "" }) {
  return (
    <svg
      className={`asterisk ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <path
        d="M50 8v84M8 50h84M20.3 20.3l59.4 59.4m0-59.4L20.3 79.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NepalClock({ className = "clock" }) {
  const [time, setTime] = useState(siteProfile.timezoneLabel);
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: siteProfile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()) + " NPT",
      );
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className={className}>{time}</span>;
}

// Parametric anodized-titanium study: every rib is a projected 3D curve.
function Sculpture() {
  const [variation, setVariation] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const formIndex = variation % heroContent.sculptureForms.length;

  const ribs = useMemo(() => {
    const result = [];
    const tilt = 0.88 + pointer.y * 0.22;
    const turn = -0.48 + pointer.x * 0.3 + variation * 0.4;
    const project = (x, y, z) => {
      const yy = y * Math.cos(tilt) - z * Math.sin(tilt);
      const zz = y * Math.sin(tilt) + z * Math.cos(tilt);
      return [
        260 + (x * Math.cos(turn) - yy * Math.sin(turn)),
        245 + (x * Math.sin(turn) + yy * Math.cos(turn)),
        zz,
      ];
    };
    for (let i = 0; i < 100; i++) {
      const u = (i / 100) * Math.PI * 2;
      const radius = 151 + (formIndex === 1 ? 13 * Math.cos(3 * u) : 0);
      const tube = 63 + (formIndex === 2 ? 14 * Math.sin(2 * u) : 0);
      const points = [];
      for (let j = 0; j <= 48; j++) {
        const v = (j / 48) * Math.PI * 2;
        points.push(
          project(
            (radius + tube * Math.cos(v)) * Math.cos(u),
            (radius + tube * Math.cos(v)) * Math.sin(u),
            tube * Math.sin(v),
          ),
        );
      }
      const depth = project(radius * Math.cos(u), radius * Math.sin(u), 0)[2];
      const light =
        58 +
        Math.sin(u - 0.5 + pointer.x * 0.5) * 14 +
        Math.cos(u * 2) * 4 +
        (depth / 200) * 5;
      result.push({
        d:
          points
            .map(
              (p, j) => `${j ? "L" : "M"}${p[0].toFixed(2)},${p[1].toFixed(2)}`,
            )
            .join(" ") + "Z",
        depth,
        fill: `hsl(214 58% ${Math.min(78, Math.max(36, light)).toFixed(1)}%)`,
      });
    }
    return result.sort((a, b) => a.depth - b.depth);
  }, [pointer, variation, formIndex]);

  const move = (event) => {
    if (
      event.pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    const next = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setPointer(next));
  };

  return (
    <div
      className="sculpture"
      onPointerMove={move}
      onPointerLeave={() => {
        cancelAnimationFrame(frame.current);
        setPointer({ x: 0, y: 0 });
      }}
    >
      <svg
        className="sculpture-svg"
        viewBox="0 0 520 490"
        role="img"
        aria-label="An anodized blue sculptural loop made of a hundred fine ribs"
      >
        <defs>
          <radialGradient id="sculpture-halo" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#8bbcf8" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#b5d3f8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#dfebfa" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="235" r="215" fill="url(#sculpture-halo)" />
        <ellipse
          cx="265"
          cy="448"
          rx="124"
          ry="10"
          fill="#0b192e"
          opacity=".11"
        />
        <g stroke="#1b3f70" strokeWidth="0.7" strokeLinejoin="round">
          {ribs.map((rib, i) => (
            <path key={i} d={rib.d} fill={rib.fill} />
          ))}
        </g>
      </svg>
      <div className="sculpture-caption">
        <span>
          FIG. 0{formIndex + 1} · {heroContent.sculptureForms[formIndex]}
        </span>
        <div className="sculpture-controls">
          <div className="sculpture-steps" aria-label="Sculpture form presets">
            {heroContent.sculptureForms.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={
                  idx === formIndex
                    ? "sculpture-step is-active"
                    : "sculpture-step"
                }
                aria-label={`Select form 0${idx + 1}: ${label}`}
                aria-pressed={idx === formIndex}
                onClick={() => setVariation(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sculpture-next"
            onClick={() => setVariation((v) => v + 1)}
            aria-label="Change sculpture shape"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M19 8a8 8 0 1 0 1 7M19 3v5h-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Next form</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ApexPreview({ interactive = false }) {
  const [toggled, setToggled] = useState(true);
  const [checked, setChecked] = useState(true);
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className="project-art apex-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="apex-sheet">
        <div className="mock-top">
          <span className="apex-logo">apex</span>
          <span>Interface System · v1.0</span>
        </div>
        <div className="apex-title">
          Small details.
          <br />
          <span>Better interfaces.</span>
        </div>
        <div className="apex-components">
          <div className="apex-type">
            <small>Typography</small>
            <span>Aa</span>
            <div>Balanced rhythm & scale</div>
          </div>
          <div className="apex-controls">
            <small>Controls</small>
            {interactive ? (
              <button
                type="button"
                className="mock-button mock-interactive"
                onClick={() => setClicked((c) => !c)}
              >
                <span>{clicked ? "Confirmed" : "Continue"}</span>
                <span>{clicked ? "✓" : "›"}</span>
              </button>
            ) : (
              <div className="mock-button">
                <span>Continue</span>
                <span>›</span>
              </div>
            )}
            <div className="control-row">
              {interactive ? (
                <>
                  <button
                    type="button"
                    aria-label="Toggle demo switch"
                    aria-pressed={toggled}
                    className={
                      toggled
                        ? "mock-toggle mock-interactive"
                        : "mock-toggle is-off mock-interactive"
                    }
                    onClick={() => setToggled((t) => !t)}
                  />
                  <button
                    type="button"
                    aria-label="Toggle demo checkbox"
                    aria-pressed={checked}
                    className={
                      checked
                        ? "mock-check mock-interactive"
                        : "mock-check is-unchecked mock-interactive"
                    }
                    onClick={() => setChecked((c) => !c)}
                  >
                    {checked ? "✓" : ""}
                  </button>
                </>
              ) : (
                <>
                  <span className="mock-toggle" />
                  <span className="mock-check">✓</span>
                </>
              )}
              <span className="mock-plus">+</span>
            </div>
            <div className="mock-swatches">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChronosPreview({ interactive = false }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={
        playing
          ? "project-art chronos-art is-playing"
          : "project-art chronos-art"
      }
      aria-hidden={interactive ? undefined : "true"}
    >
      <span className="chronos-wordmark">chronos</span>
      <span className="chronos-caption">Spatial Audio Study</span>
      <div className="record">
        <div className="record-center">
          <Asterisk />
        </div>
      </div>
      <div className="audio-player">
        <div>
          <span className="audio-track">Somewhere, slower.</span>
          <span className="audio-artist">Sound & motion concept</span>
        </div>
        {interactive ? (
          <button
            type="button"
            className="audio-play mock-interactive"
            aria-label={playing ? "Pause preview motion" : "Play preview motion"}
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? "❚❚" : "▶"}
          </button>
        ) : (
          <span className="audio-play">▶</span>
        )}
        <div className="waveform">
          {Array.from({ length: 34 }, (_, i) => (
            <i
              key={i}
              style={{
                height: `${(8 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.3)) * 22).toFixed(2)}px`,
                animationDelay: `${(i % 7) * 0.08}s`,
              }}
            />
          ))}
        </div>
        <span className="audio-time">
          {playing ? "01:38" : "01:24"} <span>/ 04:08</span>
        </span>
      </div>
    </div>
  );
}

function VervePreview({ interactive = false }) {
  const [bagCount, setBagCount] = useState(0);

  return (
    <div
      className="project-art verve-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="verve-site">
        <div className="verve-nav">
          <span>verve</span>
          <span>Everyday Objects</span>
          <span>Bag ({bagCount})</span>
        </div>
        <div className="verve-grid">
          <div className="verve-copy">
            <small>Less, considered</small>
            <span>
              Good things.
              <br />
              <em>Quietly made.</em>
            </span>
            {interactive ? (
              <button
                type="button"
                className="verve-cta mock-interactive"
                onClick={() => setBagCount((c) => (c + 1) % 4)}
              >
                {bagCount > 0 ? "Added to bag ✓" : "Explore collection ›"}
              </button>
            ) : (
              <div>Explore collection ›</div>
            )}
          </div>
          <div className="vase-scene">
            <div className="vase-shadow" />
            <div className="vase">
              <div className="vase-opening" />
            </div>
            <span>Vessel 01</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const previews = {
  apex: ApexPreview,
  chronos: ChronosPreview,
  verve: VervePreview,
};

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      opener?.focus({ preventScroll: true });
    };
  }, []);
  const Preview = previews[project.id];
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="dialog-close"
        onClick={onClose}
        aria-label="Close project details"
      >
        ×
      </button>
      <Preview interactive />
      <div className="dialog-body">
        <span className="eyebrow">
          {project.number} · {project.status} · {project.year}
        </span>
        <h2 id="project-title">{project.title}</h2>
        <p className="dialog-intro">{project.description}</p>
        <div className="dialog-specs">
          <div>
            <small>Role</small>
            <span>{project.role}</span>
          </div>
          <div>
            <small>Focus</small>
            <span>{project.filterGroup}</span>
          </div>
          <div>
            <small>Status</small>
            <span>{project.status}</span>
          </div>
        </div>
        <div className="dialog-details">
          <div>
            <h3>The idea</h3>
            <p>{project.idea}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{project.approach}</p>
          </div>
        </div>
        {project.deliverables?.length > 0 && (
          <div className="dialog-deliverables">
            <h3>What’s explored</h3>
            <ul>
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="concept-note">
          An interface exploration from my portfolio. The artwork is a concept
          preview, not a live client product.
        </p>
        <div className="dialog-actions">
          <a
            className="apple-link"
            href={`mailto:${siteProfile.email}?subject=${encodeURIComponent(`Project inquiry (${project.title})`)}`}
            onClick={onClose}
          >
            Have something like this in mind? <Chevron />
          </a>
          {project.liveUrl && (
            <a
              className="apple-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit live site <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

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

        <div className="discipline-strip" aria-label="Focus areas">
          <div className="page-width discipline-inner">
            {disciplines.map((item, idx) => (
              <span className="discipline-item" key={item}>
                {idx > 0 && (
                  <span className="strip-divider" aria-hidden="true" />
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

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
                <dl className="about-facts" aria-label="Quick profile facts">
                  {aboutContent.quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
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

            <div className="principles-block">
              <span className="eyebrow">How I approach the web</span>
              <div className="principles-grid">
                {aboutContent.principles.map((principle) => (
                  <article className="principle-card" key={principle.number}>
                    <span className="principle-number">
                      {principle.number}
                    </span>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </article>
                ))}
              </div>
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
              Different directions, the same care.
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
                      Explore <Arrow diagonal />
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
          className="process-section"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="page-width">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Working Process</span>
                <h2 id="process-title">
                  From first note{" "}
                  <span className="muted-heading">to shipped build.</span>
                </h2>
              </div>
              <p>
                A calm, transparent workflow designed to keep design decisions,
                code quality, and timelines clear at every step.
              </p>
            </div>
            <div className="process-grid">
              {processSteps.map((step) => (
                <article className="process-card" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.summary}</p>
                  <span className="process-detail">{step.details}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="services-section page-width section-space"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">What I bring to the table</span>
              <h2 id="services-title">
                From “what if”{" "}
                <span className="muted-heading">to live on the web.</span>
              </h2>
            </div>
            <p>
              Have an idea, a design, or a website that needs a fresh pair of
              eyes? Here’s where I can help.
            </p>
          </div>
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
          <div className="stack-section">
            <div className="stack-header">
              <span className="eyebrow">Tools & Capabilities</span>
              <p>
                The core technologies and engineering habits I rely on to ship
                fast, accessible interfaces.
              </p>
            </div>
            <div className="stack-grid">
              {skillGroups.map((group) => (
                <article className="stack-card" key={group.category}>
                  <h3>{group.category}</h3>
                  <p>{group.description}</p>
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

        <section className="faq-section" id="faq" aria-labelledby="faq-title">
          <div className="page-width faq-layout">
            <div className="faq-intro">
              <span className="eyebrow">Questions & Answers</span>
              <h2 id="faq-title">
                Good to know{" "}
                <span className="muted-heading">before we start.</span>
              </h2>
              <p>
                A quick overview of how I collaborate, what I build, and what to
                send if you have something in mind.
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
