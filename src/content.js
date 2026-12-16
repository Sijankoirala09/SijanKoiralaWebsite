// Central portfolio data file — all personal details, copy, projects, skills,
// process steps, services, FAQs, and social links live here for easy updates.

export const siteProfile = {
  name: "Sijan Koirala",
  firstName: "Sijan",
  wordmark: "sijan",
  role: "Independent Web Developer",
  tagline: "Website developer & frontend engineer",
  location: "Biratnagar, Nepal",
  timezone: "Asia/Kathmandu",
  timezoneLabel: "UTC +05:45",
  availability: "Open for collaborations",
  email: "sijankoirala.official@gmail.com",
  domain: "https://sijankoirala.com.np",
  portrait: {
    src: "/portrait.jpg",
    alt: "Sijan Koirala, web developer based in Nepal",
    width: 460,
    height: 460,
  },
  signoff: "Based in Nepal · Building for the web",
  copyright: "© 2026 Sijan Koirala · Made with intention in Nepal.",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "services", label: "What I do" },
  { id: "faq", label: "FAQ" },
];

export const heroContent = {
  intro: "Sijan Koirala",
  titleTop: "A little craft.",
  titleAccent: "A lot of code.",
  descriptionLead: "I’m a web developer who cares about how things ",
  descriptionEmphasis: "feel",
  descriptionTail:
    ". Turning good ideas into websites with character, clarity, and purpose.",
  primaryCta: { label: "Explore work", href: "#work" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
  sculptureForms: [
    "Torus — Form & feeling",
    "Trefoil — Tension & rhythm",
    "Harmonic — Balance & flow",
  ],
  highlights: [
    { label: "Based in", value: "Biratnagar, Nepal" },
    { label: "Focus", value: "Frontend & UI Engineering" },
    { label: "Core Stack", value: "React · TypeScript · Node.js" },
    { label: "Availability", value: "Open for new projects" },
  ],
};

export const disciplines = [
  "Creative development",
  "Thoughtful interfaces",
  "Design systems",
  "Built for the web",
];

export const aboutContent = {
  eyebrow: "About",
  titleTop: "Curious mind.",
  titleMuted: "Careful hands.",
  lead: "Hi, I’m Sijan — a website developer & frontend engineer based in Biratnagar, Nepal.",
  paragraphs: [
    "I like the space where design meets development. A layout that breathes. A button that feels right. A website that makes sense on the phone in your hand.",
    "I build with React, modern CSS, and Node.js, bringing the visual details and the code together from the very first sketch.",
  ],
  quickFacts: [
    { label: "Location", value: "Biratnagar, Koshi, Nepal" },
    { label: "Discipline", value: "Design-minded Frontend" },
    { label: "Languages", value: "English & Nepali" },
    { label: "Collaboration", value: "Remote & Async-friendly" },
  ],
  principles: [
    {
      number: "01",
      title: "Clarity before decoration",
      description:
        "Every layout starts with hierarchy, readable typography, and an obvious path for the person using it.",
    },
    {
      number: "02",
      title: "Tactile, responsive craft",
      description:
        "Micro-interactions, spacing, and mobile ergonomics are part of the build from day one — never bolted on last.",
    },
    {
      number: "03",
      title: "Fast & accessible by default",
      description:
        "Semantic HTML, keyboard navigation, WCAG contrast, and clean prerendered output so every visitor gets the full experience.",
    },
  ],
};

// Portfolio projects: add liveUrl or repoUrl when shipping client or open-source builds.
export const projects = [
  {
    id: "apex",
    number: "01",
    title: "Apex UI",
    subtitle: "A common language for the little details.",
    category: "INTERFACE SYSTEM / FRONTEND",
    filterGroup: "Interface System",
    year: "2026",
    role: "UI Architecture & Frontend",
    status: "Concept Study",
    description:
      "An exploration of the pieces that make an interface feel like one coherent thing: type, colour, controls, and the space between them.",
    idea: "Build a small, expressive visual language that can hold together across different screens without making every screen look the same.",
    approach:
      "Start with typography and a restrained palette, then apply the same spacing and shape rules to buttons, inputs, and reusable interface elements.",
    deliverables: [
      "Modular token & scale system",
      "Interactive toggle, button & input states",
      "Accessible focus & keyboard primitives",
    ],
    tags: ["Design systems", "React", "CSS", "Interface exploration"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "chronos",
    number: "02",
    title: "Chronos Audio",
    subtitle: "An interface for getting lost in the sound.",
    category: "INTERACTION / WEB EXPERIENCE",
    filterGroup: "Web Experience",
    year: "2026",
    role: "Interaction Design & Code",
    status: "Concept Study",
    description:
      "A music player concept that gives sound a physical presence, pairing a record-inspired composition with a quiet, focused set of controls.",
    idea: "Explore how a familiar object, a vinyl record, can guide the hierarchy of a digital listening experience without overwhelming the music.",
    approach:
      "Use circular geometry, a waveform, and clear playback controls to bring the artwork and listening information into a single composition.",
    deliverables: [
      "Tactile record & waveform composition",
      "Play/pause motion & timing feedback",
      "Focused single-screen playback hierarchy",
    ],
    tags: ["Interaction design", "Audio interface", "Visual exploration"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "verve",
    number: "03",
    title: "Verve Storefront",
    subtitle: "A quieter kind of shopping experience.",
    category: "E-COMMERCE / WEB DESIGN",
    filterGroup: "E-Commerce",
    year: "2026",
    role: "Art Direction & Responsive Web",
    status: "Concept Study",
    description:
      "A storefront concept for considered objects. Warm colour, editorial typography, and generous space let the product set the tone.",
    idea: "Make an online shop feel closer to a thoughtful independent store: easy to browse, clear about the product, and never in a hurry.",
    approach:
      "Bring the product into focus through a simple composition and tactile colour palette, with a clear route from the collection to the object.",
    deliverables: [
      "Editorial product showcase layout",
      "Responsive grid & calm browsing flow",
      "Cohesive visual art direction",
    ],
    tags: ["Storefront concept", "Responsive design", "Art direction"],
    liveUrl: null,
    repoUrl: null,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover & Align",
    summary:
      "Clarify the goal, audience, and core message before opening a code editor.",
    details: "Scope notes, content outline & structure",
  },
  {
    number: "02",
    title: "Shape & Prototype",
    summary:
      "Establish typography, spacing, and visual rhythm directly around real content.",
    details: "Layout architecture & responsive composition",
  },
  {
    number: "03",
    title: "Build & Refine",
    summary:
      "Write clean, modular React and CSS with thoughtful states, motion, and mobile ergonomics.",
    details: "Component engineering & interaction polish",
  },
  {
    number: "04",
    title: "Verify & Ship",
    summary:
      "Check accessibility, browser behavior, SEO metadata, and fast static delivery before launch.",
    details: "WCAG checks, performance & deployment",
  },
];

export const services = [
  {
    title: "Websites with character",
    category: "DESIGN → DEVELOPMENT",
    bestFor: "Founders, studios & personal brands",
    typicalTimeline: "2–4 weeks",
    description:
      "A home on the web that feels like you. From the first layout to the final build, I bring the visuals and the frontend together into one considered website.",
    items: [
      "Personal & portfolio websites",
      "Business & studio websites",
      "Responsive frontend development",
    ],
  },
  {
    title: "Interfaces that make sense",
    category: "FRONTEND → INTERACTION",
    bestFor: "Products, web apps & startups",
    typicalTimeline: "Project-based or ongoing",
    description:
      "Taking a product idea or an existing design and making it work in the browser, with clear structure, reusable components, and attention to the interactions people use every day.",
    items: [
      "React interfaces & components",
      "Interactive web experiences",
      "Design-to-code implementation",
    ],
  },
  {
    title: "A better version of your site",
    category: "REFINE → REBUILD",
    bestFor: "Teams outgrowing an older website",
    typicalTimeline: "1–3 weeks",
    description:
      "A fresh look at what you already have. I can help simplify a cluttered layout, fix an awkward mobile experience, or rebuild a website that has outgrown its first version.",
    items: [
      "Website redesign & rebuilds",
      "Mobile layout improvements",
      "Performance & accessibility improvements",
    ],
  },
];

export const skillGroups = [
  {
    category: "Frontend & UI",
    description: "Building crisp, responsive interfaces in the browser.",
    items: [
      "React",
      "JavaScript (ES2024+)",
      "TypeScript",
      "HTML5",
      "Modern CSS",
      "Responsive Layout",
    ],
  },
  {
    category: "Backend & Tooling",
    description: "Shipping reliable code with modern workflows.",
    items: [
      "Node.js",
      "Vite",
      "REST APIs",
      "Git & GitHub",
      "GitHub Actions",
      "Playwright Testing",
    ],
  },
  {
    category: "Design & Craft",
    description: "Bridging visual direction and engineering quality.",
    items: [
      "Design Systems",
      "Typography & Hierarchy",
      "Micro-interactions",
      "WCAG Accessibility",
      "Static Prerendering",
      "SEO & Metadata",
    ],
  },
];

export const faqs = [
  {
    question: "What kinds of projects do you work on?",
    answer:
      "Portfolio websites, studio and small-business websites, product landing pages, and interactive React frontend applications — especially where both visual feel and clean engineering matter.",
  },
  {
    question: "Can you handle both design and frontend development?",
    answer:
      "Yes. I enjoy taking a site from early layout and visual direction straight into production React and CSS, or collaborating directly alongside an existing designer or Figma file.",
  },
  {
    question: "How do remote collaborations work from Biratnagar, Nepal?",
    answer:
      "I work comfortably async with clear written updates, preview links, and structured milestones, while overlapping easily with Asia, Europe, and flexible morning/evening windows elsewhere.",
  },
  {
    question: "Do your builds cover mobile, performance, and accessibility?",
    answer:
      "Every project is tested across mobile and desktop viewports, uses semantic HTML and keyboard-friendly controls, respects reduced-motion preferences, and is built for fast loading.",
  },
  {
    question: "What should I share when reaching out?",
    answer:
      "A short note on what you’re building, any links or references you like, and your rough timeline. Even an early idea is a great place to start a conversation.",
  },
];

export const contactContent = {
  eyebrow: "Your next idea starts here",
  statusLabel: "Let’s make something",
  headingTop: "Got a good",
  headingMuted: "feeling?",
  descriptionLine1: "A new website. An interesting collaboration.",
  descriptionLine2: "Or just a hello — I’d love to hear it.",
  responseNote: "Usually replies within 24–48 hours",
};

export const socialLinks = [
  {
    label: "GitHub",
    handle: "@Sijankoirala09",
    href: "https://github.com/Sijankoirala09",
  },
  {
    label: "LinkedIn",
    handle: "Sijan Koirala",
    href: "https://www.linkedin.com/in/sijan-koirala-2952ba3a3/",
  },
  {
    label: "Instagram",
    handle: "@siz_z69",
    href: "https://www.instagram.com/siz_z69/",
  },
];
