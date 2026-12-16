import { useEffect, useMemo, useRef, useState } from "react";
import { projects, services, socialLinks } from "./content.js";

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

function NepalClock() {
  const [time, setTime] = useState("UTC +05:45");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()) + " NPT",
      );
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span className="clock">{time}</span>;
}

// Parametric anodized-titanium study: every rib is a projected 3D curve.
const SCULPTURE_FORMS = [
  "Torus — Form & feeling",
  "Trefoil — Tension & rhythm",
  "Harmonic — Balance & flow",
];

function Sculpture() {
  const [variation, setVariation] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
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
      const radius = 151 + (variation % 3 === 1 ? 13 * Math.cos(3 * u) : 0);
      const tube = 63 + (variation % 3 === 2 ? 14 * Math.sin(2 * u) : 0);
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
  }, [pointer, variation]);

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

  const formIndex = variation % 3;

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
          FIG. 0{formIndex + 1} · {SCULPTURE_FORMS[formIndex]}
        </span>
        <button
          type="button"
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
  );
}

function ApexPreview() {
  return (
    <div className="project-art apex-art" aria-hidden="true">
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
            <div className="mock-button">
              <span>Continue</span>
              <span>›</span>
            </div>
            <div className="control-row">
              <span className="mock-toggle" />
              <span className="mock-check">✓</span>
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

function ChronosPreview() {
  return (
    <div className="project-art chronos-art" aria-hidden="true">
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
        <span className="audio-play">▶</span>
        <div className="waveform">
          {Array.from({ length: 34 }, (_, i) => (
            <i
              key={i}
              style={{
                height: `${(8 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.3)) * 22).toFixed(2)}px`,
              }}
            />
          ))}
        </div>
        <span className="audio-time">
          01:24 <span>/ 04:08</span>
        </span>
      </div>
    </div>
  );
}

function VervePreview() {
  return (
    <div className="project-art verve-art" aria-hidden="true">
      <div className="verve-site">
        <div className="verve-nav">
          <span>verve</span>
          <span>Everyday Objects</span>
          <span>Bag (0)</span>
        </div>
        <div className="verve-grid">
          <div className="verve-copy">
            <small>Less, considered</small>
            <span>
              Good things.
              <br />
              <em>Quietly made.</em>
            </span>
            <div>Explore collection ›</div>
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
      <Preview />
      <div className="dialog-body">
        <span className="eyebrow">{project.number} · Concept study</span>
        <h2 id="project-title">{project.title}</h2>
        <p className="dialog-intro">{project.description}</p>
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
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="concept-note">
          An interface exploration from my portfolio. The artwork is a concept
          preview, not a live client product.
        </p>
        <a
          className="apple-link"
          href="mailto:sijankoirala.official@gmail.com?subject=Let%E2%80%99s%20build%20something"
          onClick={onClose}
        >
          Have something like this in mind? <Chevron />
        </a>
      </div>
    </dialog>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [copyState, setCopyState] = useState("Copy email");
  const [activeSection, setActiveSection] = useState("");
  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);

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
      await navigator.clipboard.writeText("sijankoirala.official@gmail.com");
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
          <a className="wordmark" href="#top" aria-label="Sijan Koirala home">
            <img
              className="brand-avatar"
              src="/portrait.jpg"
              alt=""
              width="32"
              height="32"
            />
            <span>sijan</span>
          </a>
          <span className="header-role">Independent Web Developer</span>
          <nav
            id="navigation"
            className={menuOpen ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            {[
              ["about", "About"],
              ["work", "Work"],
              ["services", "What I do"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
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
              <i className="status-dot" /> Open for collaborations
            </span>
            <span className="location-meta">
              Biratnagar, Nepal <span aria-hidden="true">·</span>{" "}
              <NepalClock />
            </span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              <span className="hero-intro">Sijan Koirala</span>
              <h1 id="hero-title">
                A little craft.
                <br />
                <span>A lot of code.</span>
              </h1>
              <p className="hero-description">
                I’m a web developer who cares about how things <em>feel</em>.
                Turning good ideas into websites with character, clarity, and
                purpose.
              </p>
              <div className="hero-actions">
                <a href="#work" className="primary-pill">
                  Explore work
                </a>
                <a href="#contact" className="apple-link">
                  Get in touch <Chevron />
                </a>
              </div>
            </div>
            <Sculpture />
          </div>
        </section>

        <div className="discipline-strip" aria-label="Focus areas">
          <div className="page-width discipline-inner">
            <span>Creative development</span>
            <span className="strip-divider" aria-hidden="true" />
            <span>Thoughtful interfaces</span>
            <span className="strip-divider" aria-hidden="true" />
            <span>Built for the web</span>
          </div>
        </div>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="page-width about-inner">
            <div className="about-photo">
              <div className="photo-frame">
                <img
                  src="/portrait.jpg"
                  width="460"
                  height="460"
                  alt="Sijan Koirala, web developer based in Nepal"
                />
              </div>
              <div className="photo-caption">
                <span>Sijan Koirala</span>
                <span>Biratnagar, Nepal</span>
              </div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">About</span>
              <h2 id="about-title">
                Curious mind.
                <br />
                <span className="muted-heading">Careful hands.</span>
              </h2>
              <p className="about-lead">
                Hi, I’m Sijan — a website developer & frontend engineer based in
                Biratnagar, Nepal.
              </p>
              <p>
                I like the space where design meets development. A layout that
                breathes. A button that feels right. A website that makes sense
                on the phone in your hand.
              </p>
              <p>
                I build with React, modern CSS, and Node.js, bringing the visual
                details and the code together from the very first sketch.
              </p>
              <div className="about-signoff">
                <span className="signature">Sijan.</span>
                <span>Based in Nepal · Building for the web</span>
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
          <div className="projects-grid">
            {projects.map((project) => {
              const Preview = previews[project.id];
              return (
                <article
                  key={project.id}
                  className={`project project-${project.id}`}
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
                      <span className="project-number">{project.number}</span>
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
                    <span>Concept Study</span>
                  </div>
                </article>
              );
            })}
          </div>
          <a
            className="apple-link github-link"
            href="https://github.com/Sijankoirala09"
            target="_blank"
            rel="noreferrer"
          >
            More under the hood on GitHub <Chevron />
          </a>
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
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
          <div className="toolbox">
            <span className="eyebrow">Tools of the trade</span>
            <div>
              {[
                "React",
                "JavaScript",
                "TypeScript",
                "Node.js",
                "CSS",
                "Git & GitHub",
              ].map((tool) => (
                <span key={tool}>{tool}</span>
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
              <span className="eyebrow">Your next idea starts here</span>
              <span>
                <i className="status-dot" /> Let’s make something
              </span>
            </div>
            <a
              className="contact-heading"
              href="mailto:sijankoirala.official@gmail.com"
            >
              <h2 id="contact-title">
                Got a good
                <br />
                <span>feeling?</span>
              </h2>
              <Arrow diagonal />
            </a>
            <div className="contact-bottom">
              <p>
                A new website. An interesting collaboration.
                <br />
                Or just a hello — I’d love to hear it.
              </p>
              <div className="email-block">
                <a href="mailto:sijankoirala.official@gmail.com">
                  sijankoirala.official@gmail.com <Arrow diagonal />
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
            sijan
          </a>
          <span className="footer-credit">
            © 2026 Sijan Koirala · Made with intention in Nepal.
          </span>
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
