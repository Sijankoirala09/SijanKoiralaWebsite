// Central portfolio data file — edit personal details, projects, skills,
// process, services, FAQs, and social links here for English (`en`) and Nepali (`ne`).

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Sijankoirala09",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sijan-koirala-2952ba3a3/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/siz_z69/",
  },
];

export const translations = {
  en: {
    meta: {
      title: "Sijan Koirala — Independent Web Developer",
    },
    siteProfile: {
      name: "Sijan Koirala",
      firstName: "Sijan",
      wordmark: "sijan",
      role: "Independent Web Developer",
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
    },
    navLinks: [
      { id: "about", label: "About" },
      { id: "work", label: "Work" },
      { id: "services", label: "Services" },
      { id: "faq", label: "FAQ" },
    ],
    heroContent: {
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
        { label: "Focus", value: "Frontend & UI Engineering" },
        { label: "Core Stack", value: "React · TypeScript · Node.js" },
        { label: "Collaboration", value: "Remote · Async-friendly" },
      ],
    },
    aboutContent: {
      eyebrow: "About",
      titleTop: "Curious mind.",
      titleMuted: "Careful hands.",
      lead: "Hi, I’m Sijan — a website developer & frontend engineer based in Biratnagar, Nepal.",
      paragraphs: [
        "I like the space where design meets development. A layout that breathes. A button that feels right. A website that makes sense on the phone in your hand.",
        "I build with React, TypeScript, modern CSS, and Node.js — bringing visual craft, accessibility, and clean engineering together from the very first sketch.",
      ],
      skillGroups: [
        {
          category: "Frontend & UI",
          items: ["React", "TypeScript", "JavaScript", "Modern CSS", "HTML5"],
        },
        {
          category: "Backend & Tooling",
          items: ["Node.js", "Vite", "REST APIs", "Git & GitHub", "Playwright"],
        },
        {
          category: "Design & Craft",
          items: [
            "Design Systems",
            "Micro-interactions",
            "WCAG Accessibility",
            "Static Prerendering",
            "SEO",
          ],
        },
      ],
    },
    projects: [
      {
        id: "apex",
        number: "01",
        title: "Apex UI",
        subtitle: "A common language for the little details.",
        category: "INTERFACE SYSTEM / FRONTEND",
        filterKey: "interface-system",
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
          "Modular typography & colour token scale",
          "Interactive toggle, button & checkbox states",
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
        filterKey: "web-experience",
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
        filterKey: "e-commerce",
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
          "Interactive bag counter & micro-feedback",
        ],
        tags: ["Storefront concept", "Responsive design", "Art direction"],
        liveUrl: null,
        repoUrl: null,
      },
    ],
    processSteps: [
      {
        number: "01",
        title: "Discover",
        summary:
          "Align on goals, audience, and structure before writing a line of code.",
      },
      {
        number: "02",
        title: "Design",
        summary:
          "Shape typography, layout rhythm, and responsive flow around real content.",
      },
      {
        number: "03",
        title: "Build",
        summary:
          "Craft modular React & CSS with tactile interactions and mobile ergonomics.",
      },
      {
        number: "04",
        title: "Ship",
        summary:
          "Verify accessibility, SEO, and fast static performance across devices.",
      },
    ],
    services: [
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
          "Taking a product idea or an existing design and making it work in the browser, with clear structure, reusable components, and attention to everyday interactions.",
        items: [
          "React interfaces & components",
          "Interactive web experiences",
          "Design-to-code implementation",
        ],
      },
      {
        title: "A better version of your site",
        category: "REFINE → REBUILD",
        bestFor: "Teams outgrowing an older site",
        typicalTimeline: "1–3 weeks",
        description:
          "A fresh look at what you already have. I can simplify a cluttered layout, fix an awkward mobile experience, or rebuild a site that has outgrown its first version.",
        items: [
          "Website redesign & rebuilds",
          "Mobile layout improvements",
          "Performance & accessibility improvements",
        ],
      },
    ],
    faqs: [
      {
        question: "What kinds of projects do you work on?",
        answer:
          "Portfolio websites, studio and small-business sites, product landing pages, and interactive React frontend applications where both visual feel and clean engineering matter.",
      },
      {
        question: "Can you handle both design and frontend development?",
        answer:
          "Yes. I enjoy taking a site from early layout and visual direction straight into production React and CSS, or collaborating directly alongside an existing designer or Figma file.",
      },
      {
        question: "How do remote collaborations work from Nepal?",
        answer:
          "I work async-friendly with clear written updates, live preview links, and structured milestones — overlapping comfortably with Asia, Europe, and flexible morning/evening windows elsewhere.",
      },
      {
        question:
          "Do your builds cover mobile, performance, and accessibility?",
        answer:
          "Every build is tested across mobile and desktop viewports, uses semantic HTML and keyboard-friendly controls, respects reduced-motion preferences, and ships fast static output.",
      },
    ],
    contactContent: {
      eyebrow: "Your next idea starts here",
      statusLabel: "Let’s make something",
      headingTop: "Got a good",
      headingMuted: "feeling?",
      descriptionLine1: "A new website. An interesting collaboration.",
      descriptionLine2: "Or just a hello — I’d love to hear it.",
      responseNote: "Usually replies within 24–48 hours",
    },
    ui: {
      skipToContent: "Skip to content",
      homeAriaLabel: "Sijan Koirala home",
      mainNavLabel: "Main navigation",
      navContact: "Let’s talk",
      openNav: "Open navigation",
      closeNav: "Close navigation",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      langGroupLabel: "Language selection",
      socialProfilesLabel: "Social profiles",
      portfolioHighlightsLabel: "Portfolio highlights",
      coreToolsLabel: "Core tools and capabilities",
      work: {
        eyebrow: "Selected Explorations",
        titleLead: "Pixels with",
        titleMuted: "a point of view.",
        description:
          "Interface concepts exploring systems, sound, and everyday objects. Click any card to try its interactive preview.",
        filterGroupLabel: "Filter explorations by category",
        allLabel: "All",
        interactivePreview: "Interactive preview",
        explorePrefix: "Explore ",
        readAboutPrefix: "Read about ",
        githubCta: "More under the hood on GitHub",
      },
      services: {
        eyebrow: "How I work & what I do",
        titleLead: "From “what if”",
        titleMuted: "to live on the web.",
        description:
          "A clear, collaborative workflow to turn an idea or design into a fast, refined website.",
        processAriaLabel: "Working process",
        bestForLabel: "Best for:",
        typicalPaceLabel: "Typical pace:",
      },
      faq: {
        eyebrow: "Questions & Answers",
        titleLead: "Good to know",
        titleMuted: "before we start.",
        description:
          "A quick overview of how I collaborate, what I build, and what to expect when working together.",
        cta: "Ask something directly",
      },
      contact: {
        localTimeLabel: "Local time:",
        copyEmail: "Copy email",
        emailCopied: "Email copied ✓",
        copyFallback: "Use the email link ↗",
      },
      footer: {
        backToTop: "Back to top",
      },
      sculpture: {
        ariaLabel:
          "An anodized blue sculptural loop made of a hundred fine ribs",
        figPrefix: "FIG. ",
        presetsLabel: "Sculpture form presets",
        selectFormPrefix: "Select form ",
        changeShapeLabel: "Change sculpture shape",
        nextForm: "Next form",
      },
      dialog: {
        closeLabel: "Close project details",
        ideaHeading: "The idea",
        approachHeading: "The approach",
        exploredHeading: "What’s explored",
        conceptNote:
          "An interface exploration from my portfolio. The artwork is a concept preview, not a live client product.",
        inquiryCta: "Have something like this in mind?",
        inquirySubjectPrefix: "Project inquiry",
        visitLiveSite: "Visit live site",
      },
      clock: {
        suffix: "NPT",
      },
      previews: {
        apex: {
          systemLabel: "Interface System · v1.0",
          titleTop: "Small details.",
          titleAccent: "Better interfaces.",
          typographyLabel: "Typography",
          typographyNote: "Balanced rhythm & scale",
          controlsLabel: "Controls",
          continueLabel: "Continue",
          confirmedLabel: "Confirmed",
          toggleSwitchLabel: "Toggle demo switch",
          toggleCheckboxLabel: "Toggle demo checkbox",
        },
        chronos: {
          caption: "Spatial Audio Study",
          track: "Somewhere, slower.",
          artist: "Sound & motion concept",
          playLabel: "Play preview motion",
          pauseLabel: "Pause preview motion",
        },
        verve: {
          category: "Everyday Objects",
          bagLabel: "Bag",
          tagline: "Less, considered",
          titleTop: "Good things.",
          titleAccent: "Quietly made.",
          exploreCta: "Explore collection ›",
          addedCta: "Added to bag ✓",
          vesselLabel: "Vessel 01",
        },
      },
    },
  },
  ne: {
    meta: {
      title: "सिजन कोइराला — स्वतन्त्र वेब डेभलपर",
    },
    siteProfile: {
      name: "सिजन कोइराला",
      firstName: "सिजन",
      wordmark: "sijan",
      role: "स्वतन्त्र वेब डेभलपर",
      location: "विराटनगर, नेपाल",
      timezone: "Asia/Kathmandu",
      timezoneLabel: "UTC +०५:४५",
      availability: "सहकार्यका लागि उपलब्ध",
      email: "sijankoirala.official@gmail.com",
      domain: "https://sijankoirala.com.np",
      portrait: {
        src: "/portrait.jpg",
        alt: "नेपालमा आधारित वेब डेभलपर सिजन कोइराला",
        width: 460,
        height: 460,
      },
      signoff: "नेपालमा आधारित · वेबका लागि निर्माण",
      copyright: "© २०२६ सिजन कोइराला · नेपालमा आत्मीयताका साथ निर्मित।",
    },
    navLinks: [
      { id: "about", label: "परिचय" },
      { id: "work", label: "कामहरू" },
      { id: "services", label: "सेवाहरू" },
      { id: "faq", label: "प्रश्नोत्तर" },
    ],
    heroContent: {
      intro: "सिजन कोइराला",
      titleTop: "अलिकति कला।",
      titleAccent: "धेरै कोड।",
      descriptionLead: "म वेबसाइटहरू कस्तो ",
      descriptionEmphasis: "अनुभूत",
      descriptionTail:
        " हुन्छन् भन्ने कुरामा ध्यान दिने वेब डेभलपर हुँ। राम्रा विचारहरूलाई मौलिकता, स्पष्टता र उद्देश्यसहितका वेबसाइटमा रूपान्तरण गर्छु।",
      primaryCta: { label: "कामहरू हेर्नुहोस्", href: "#work" },
      secondaryCta: { label: "सम्पर्क गर्नुहोस्", href: "#contact" },
      sculptureForms: [
        "टोरस — रूप र अनुभूति",
        "ट्रेफोइल — सन्तुलन र लय",
        "हार्मोनिक — सामञ्जस्य र प्रवाह",
      ],
      highlights: [
        { label: "मुख्य क्षेत्र", value: "फ्रन्टएन्ड र UI इन्जिनियरिङ" },
        { label: "मुख्य प्रविधि", value: "React · TypeScript · Node.js" },
        { label: "सहकार्य", value: "रिमोट · समय-अनुकूल" },
      ],
    },
    aboutContent: {
      eyebrow: "परिचय",
      titleTop: "जिज्ञासु मन।",
      titleMuted: "सिपालु हात।",
      lead: "नमस्ते, म सिजन — विराटनगर, नेपालमा आधारित वेबसाइट डेभलपर तथा फ्रन्टएन्ड इन्जिनियर हुँ।",
      paragraphs: [
        "मलाई डिजाइन र डेभलपमेन्टको संगम मन पर्छ — खुला र सहज लेआउट, छुँदा स्वाभाविक लाग्ने बटन, र तपाईंको हातको फोनमै छर्लङ्ग बुझिने वेबसाइट।",
        "म React, TypeScript, आधुनिक CSS र Node.js प्रयोग गरेर काम गर्छु — सुरुवाती स्केचदेखि नै दृश्य सौन्दर्य, पहुँचयोग्यता (accessibility) र सफा कोडलाई एकसाथ जोड्छु।",
      ],
      skillGroups: [
        {
          category: "फ्रन्टएन्ड र UI",
          items: ["React", "TypeScript", "JavaScript", "आधुनिक CSS", "HTML5"],
        },
        {
          category: "ब्याकएन्ड र टुल्स",
          items: ["Node.js", "Vite", "REST APIs", "Git & GitHub", "Playwright"],
        },
        {
          category: "डिजाइन र कला",
          items: [
            "डिजाइन सिस्टम्स",
            "माइक्रो-इन्टर्‍याक्सन",
            "WCAG पहुँचयोग्यता",
            "स्ट्याटिक प्रिरेन्डरिङ",
            "SEO",
          ],
        },
      ],
    },
    projects: [
      {
        id: "apex",
        number: "०१",
        title: "Apex UI",
        subtitle: "साना विवरणहरूका लागि एक साझा दृश्य भाषा।",
        category: "इन्टरफेस प्रणाली / फ्रन्टएन्ड",
        filterKey: "interface-system",
        filterGroup: "इन्टरफेस प्रणाली",
        year: "२०२६",
        role: "UI आर्किटेक्चर र फ्रन्टएन्ड",
        status: "अवधारणा अध्ययन",
        description:
          "इन्टरफेसलाई एकसमान र सुसंगत बनाउने तत्वहरूको अन्वेषण: टाइपोग्राफी, रङ, कन्ट्रोलहरू र तिनका बीचको सन्तुलन।",
        idea: "हरेक स्क्रिन उस्तै नदेखिए पनि विभिन्न स्क्रिनहरूमा एकै खालको सन्तुलन कायम राख्ने सानो र अर्थपूर्ण दृश्य भाषा निर्माण गर्नु।",
        approach:
          "स्पष्ट टाइपोग्राफी र सन्तुलित रङ प्यालेटबाट सुरु गरी बटन, इनपुट र पुनःप्रयोग हुने UI तत्वहरूमा एउटै स्पेसिङ र आकार नियम लागू गर्नु।",
        deliverables: [
          "मोड्युलर टाइपोग्राफी र रङ टोकन स्केल",
          "अन्तरक्रियात्मक टगल, बटन र चेकबक्स अवस्थाहरू",
          "सुलभ फोकस र किबोर्ड प्रिमिटिभहरू",
        ],
        tags: ["डिजाइन सिस्टम्स", "React", "CSS", "इन्टरफेस अन्वेषण"],
        liveUrl: null,
        repoUrl: null,
      },
      {
        id: "chronos",
        number: "०२",
        title: "Chronos Audio",
        subtitle: "ध्वनिमा हराउने एक शान्त इन्टरफेस।",
        category: "अन्तरक्रिया / वेब अनुभव",
        filterKey: "web-experience",
        filterGroup: "वेब अनुभव",
        year: "२०२६",
        role: "इन्टर्‍याक्सन डिजाइन र कोड",
        status: "अवधारणा अध्ययन",
        description:
          "ध्वनिलाई भौतिक अनुभूति दिने संगीत प्लेयर अवधारणा, जसमा विनाइल रेकर्डबाट प्रेरित रचना र शान्त, केन्द्रित कन्ट्रोलहरू समेटिएका छन्।",
        idea: "संगीतलाई ओझेलमा नपारी एक परिचित वस्तु — विनाइल रेकर्डले डिजिटल सुन्ने अनुभवको संरचनालाई कसरी मार्गदर्शन गर्न सक्छ भनेर खोज्नु।",
        approach:
          "गोलाकार ज्यामिति, वेभफर्म र स्पष्ट प्लेब्याक कन्ट्रोलहरू प्रयोग गरेर कलाकृति र सुन्ने जानकारीलाई एउटै संरचनामा जोड्नु।",
        deliverables: [
          "स्पर्शनीय रेकर्ड र वेभफर्म रचना",
          "प्ले/पज गति र समय प्रतिक्रिया",
          "केन्द्रित एक-स्क्रिन प्लेब्याक संरचना",
        ],
        tags: ["इन्टर्‍याक्सन डिजाइन", "अडियो इन्टरफेस", "दृश्य अन्वेषण"],
        liveUrl: null,
        repoUrl: null,
      },
      {
        id: "verve",
        number: "०३",
        title: "Verve Storefront",
        subtitle: "किनमेलको अझ शान्त र सहज अनुभव।",
        category: "ई-कमर्स / वेब डिजाइन",
        filterKey: "e-commerce",
        filterGroup: "ई-कमर्स",
        year: "२०२६",
        role: "आर्ट डिरेक्सन र रेस्पोन्सिभ वेब",
        status: "अवधारणा अध्ययन",
        description:
          "विशेष वस्तुहरूका लागि तयार गरिएको स्टोरफ्रन्ट अवधारणा। न्यानो रङ, सम्पादकीय टाइपोग्राफी र खुला स्थानले उत्पादनलाई नै मुख्य आकर्षण बनाउँछ।",
        idea: "अनलाइन पसललाई एक विचारशील स्वतन्त्र पसल जस्तै महसुस गराउनु — हेर्न सजिलो, उत्पादनबारे स्पष्ट र हताररहित।",
        approach:
          "सरल संरचना र आकर्षक रङ प्यालेटमार्फत उत्पादनलाई केन्द्रमा राख्दै संग्रहबाट सिधै वस्तुसम्म पुग्ने स्पष्ट बाटो बनाउनु।",
        deliverables: [
          "सम्पादकीय उत्पादन प्रदर्शनी लेआउट",
          "रेस्पोन्सिभ ग्रिड र शान्त ब्राउजिङ प्रवाह",
          "अन्तरक्रियात्मक ब्याग काउन्टर र माइक्रो-प्रतिक्रिया",
        ],
        tags: ["स्टोरफ्रन्ट अवधारणा", "रेस्पोन्सिभ डिजाइन", "आर्ट डिरेक्सन"],
        liveUrl: null,
        repoUrl: null,
      },
    ],
    processSteps: [
      {
        number: "०१",
        title: "खोज र बुझाइ",
        summary:
          "कोड लेख्नुअघि नै लक्ष्य, लक्षित प्रयोगकर्ता र संरचनाबारे स्पष्ट समझदारी बनाइन्छ।",
      },
      {
        number: "०२",
        title: "डिजाइन",
        summary:
          "वास्तविक सामग्रीको वरिपरि टाइपोग्राफी, लेआउटको लय र रेस्पोन्सिभ प्रवाह तयार पारिन्छ।",
      },
      {
        number: "०३",
        title: "निर्माण",
        summary:
          "सहज अन्तरक्रिया र मोबाइल उपयोगितासहित मोड्युलर React र CSS बाट निर्माण गरिन्छ।",
      },
      {
        number: "०४",
        title: "प्रकाशन",
        summary:
          "सबै उपकरणमा पहुँचयोग्यता (accessibility), SEO र छिटो स्ट्याटिक प्रदर्शन प्रमाणित गरिन्छ।",
      },
    ],
    services: [
      {
        title: "मौलिक पहिचान भएका वेबसाइटहरू",
        category: "डिजाइन → डेभलपमेन्ट",
        bestFor: "संस्थापक, स्टुडियो र व्यक्तिगत ब्रान्डहरू",
        typicalTimeline: "२–४ हप्ता",
        description:
          "तपाईंको पहिचान झल्काउने वेब ठेगाना। सुरुवाती लेआउटदेखि अन्तिम निर्माणसम्म, म दृश्य सौन्दर्य र फ्रन्टएन्डलाई एउटै विचारशील वेबसाइटमा जोड्छु।",
        items: [
          "व्यक्तिगत र पोर्टफोलियो वेबसाइटहरू",
          "व्यवसाय र स्टुडियो वेबसाइटहरू",
          "रेस्पोन्सिभ फ्रन्टएन्ड डेभलपमेन्ट",
        ],
      },
      {
        title: "सहज र अर्थपूर्ण इन्टरफेसहरू",
        category: "फ्रन्टएन्ड → अन्तरक्रिया",
        bestFor: "उत्पादन, वेब एप र स्टार्टअपहरू",
        typicalTimeline: "परियोजना-आधारित वा निरन्तर",
        description:
          "कुनै उत्पादन विचार वा तयार डिजाइनलाई स्पष्ट संरचना, पुनःप्रयोग हुने कम्पोनेन्ट र दैनिक अन्तरक्रियामा ध्यान दिँदै ब्राउजरमा जीवन्त बनाउने काम।",
        items: [
          "React इन्टरफेस र कम्पोनेन्टहरू",
          "अन्तरक्रियात्मक वेब अनुभवहरू",
          "डिजाइनबाट कोड रूपान्तरण",
        ],
      },
      {
        title: "तपाईंको साइटको अझ राम्रो रूप",
        category: "सुधार → पुनर्निर्माण",
        bestFor: "पुरानो साइटबाट अघि बढ्न चाहने टिमहरू",
        typicalTimeline: "१–३ हप्ता",
        description:
          "तपाईंसँग पहिले नै भएको साइटलाई नयाँ दृष्टिकोण। म भद्दा लेआउटलाई सरल बनाउन, मोबाइल अनुभव सुधार्न वा पुरानो साइटलाई नयाँ रूप दिन सक्छु।",
        items: [
          "वेबसाइट रिडिजाइन र पुनर्निर्माण",
          "मोबाइल लेआउट सुधार",
          "गति र पहुँचयोग्यता (accessibility) सुधार",
        ],
      },
    ],
    faqs: [
      {
        question: "तपाईं कस्ता किसिमका परियोजनाहरूमा काम गर्नुहुन्छ?",
        answer:
          "पोर्टफोलियो वेबसाइट, स्टुडियो र साना व्यवसायका साइटहरू, उत्पादन ल्यान्डिङ पेजहरू, र दृश्य अनुभूति तथा सफा इन्जिनियरिङ दुवै महत्वपूर्ण हुने अन्तरक्रियात्मक React फ्रन्टएन्ड एप्लिकेसनहरू।",
      },
      {
        question: "के तपाईं डिजाइन र फ्रन्टएन्ड डेभलपमेन्ट दुवै सम्हाल्नुहुन्छ?",
        answer:
          "हो। म सुरुवाती लेआउट र दृश्य निर्देशनबाट सिधै उत्पादनयोग्य React र CSS सम्म साइट तयार गर्न मन पराउँछु, वा विद्यमान डिजाइनर र Figma फाइलसँगै सहकार्य गरेर काम गर्छु।",
      },
      {
        question: "नेपालबाट रिमोट सहकार्य कसरी चल्छ?",
        answer:
          "म स्पष्ट लिखित अपडेट, लाइभ प्रिभ्यु लिङ्क र व्यवस्थित चरणहरूसहित समय-अनुकूल (async-friendly) तरिकाले काम गर्छु — एसिया, युरोप र अन्य क्षेत्रका समयसँग सहजै तालमेल मिल्छ।",
      },
      {
        question:
          "के तपाईंको काममा मोबाइल, प्रदर्शन (performance) र पहुँचयोग्यता समेटिन्छ?",
        answer:
          "हरेक वेबसाइट मोबाइल र डेस्कटप स्क्रिनमा परीक्षण गरिन्छ, सेमान्टिक HTML र किबोर्ड-मैत्री कन्ट्रोल प्रयोग गरिन्छ, reduced-motion प्राथमिकता सम्मान गरिन्छ र छिटो स्ट्याटिक आउटपुट दिइन्छ।",
      },
    ],
    contactContent: {
      eyebrow: "तपाईंको अर्को विचार यहाँबाट सुरु हुन्छ",
      statusLabel: "केही नयाँ बनाऔँ",
      headingTop: "राम्रो विचार",
      headingMuted: "छ मनमा?",
      descriptionLine1: "नयाँ वेबसाइट। रोचक सहकार्य।",
      descriptionLine2: "वा केवल नमस्ते भन्न नै — म सुन्न उत्साहित छु।",
      responseNote: "सामान्यतया २४–४८ घण्टाभित्र जवाफ दिइन्छ",
    },
    ui: {
      skipToContent: "मुख्य सामग्रीमा जानुहोस्",
      homeAriaLabel: "सिजन कोइराला गृहपृष्ठ",
      mainNavLabel: "मुख्य मेनु",
      navContact: "कुरा गरौँ",
      openNav: "मेनु खोल्नुहोस्",
      closeNav: "मेनु बन्द गर्नुहोस्",
      switchToDark: "डार्क मोडमा बदल्नुहोस्",
      switchToLight: "लाइट मोडमा बदल्नुहोस्",
      langGroupLabel: "भाषा छनोट",
      socialProfilesLabel: "सामाजिक सञ्जाल",
      portfolioHighlightsLabel: "पोर्टफोलियो मुख्य बुँदाहरू",
      coreToolsLabel: "मुख्य प्रविधि र सीपहरू",
      work: {
        eyebrow: "छानिएका प्रयोगहरू",
        titleLead: "पिक्सेलहरू,",
        titleMuted: "एक दृष्टिकोणसहित।",
        description:
          "डिजाइन प्रणाली, ध्वनि र दैनिक वस्तुहरूमाथि गरिएका इन्टरफेस अवधारणाहरू। अन्तरक्रियात्मक पूर्वावलोकन चलाउन कुनै पनि कार्डमा क्लिक गर्नुहोस्।",
        filterGroupLabel: "श्रेणी अनुसार कामहरू छान्नुहोस्",
        allLabel: "सबै",
        interactivePreview: "अन्तरक्रियात्मक पूर्वावलोकन",
        explorePrefix: "अन्वेषण गर्नुहोस्: ",
        readAboutPrefix: "विवरण पढ्नुहोस्: ",
        githubCta: "GitHub मा थप कामहरू हेर्नुहोस्",
      },
      services: {
        eyebrow: "काम गर्ने तरिका र सेवाहरू",
        titleLead: "“के होला” बाट",
        titleMuted: "लाइभ वेबसाइटसम्म।",
        description:
          "कुनै पनि विचार वा डिजाइनलाई छिटो र परिष्कृत वेबसाइटमा बदल्ने स्पष्ट र सहकार्यपूर्ण प्रक्रिया।",
        processAriaLabel: "कार्य प्रक्रिया",
        bestForLabel: "उपयुक्त:",
        typicalPaceLabel: "अनुमानित समय:",
      },
      faq: {
        eyebrow: "प्रश्न र उत्तर",
        titleLead: "सुरु गर्नुअघि",
        titleMuted: "जान्नुपर्ने कुराहरू।",
        description:
          "म कसरी सहकार्य गर्छु, के बनाउँछु र सँगै काम गर्दा के अपेक्षा गर्न सकिन्छ भन्ने छोटो जानकारी।",
        cta: "सिधै सोध्नुहोस्",
      },
      contact: {
        localTimeLabel: "स्थानीय समय:",
        copyEmail: "इमेल कपी गर्नुहोस्",
        emailCopied: "इमेल कपी भयो ✓",
        copyFallback: "इमेल लिङ्क प्रयोग गर्नुहोस् ↗",
      },
      footer: {
        backToTop: "माथि फर्कनुहोस्",
      },
      sculpture: {
        ariaLabel: "सयवटा सूक्ष्म रिबहरूबाट बनेको एनोडाइज्ड निलो मूर्तिकला लूप",
        figPrefix: "चित्र ",
        presetsLabel: "मूर्तिकलाका रूपहरू",
        selectFormPrefix: "रूप छान्नुहोस् ",
        changeShapeLabel: "मूर्तिकलाको आकार बदल्नुहोस्",
        nextForm: "अर्को रूप",
      },
      dialog: {
        closeLabel: "परियोजना विवरण बन्द गर्नुहोस्",
        ideaHeading: "मुख्य विचार",
        approachHeading: "दृष्टिकोण र विधि",
        exploredHeading: "के अन्वेषण गरियो",
        conceptNote:
          "यो मेरो पोर्टफोलियोबाट लिइएको इन्टरफेस अन्वेषण हो। यहाँ देखाइएको कलाकृति अवधारणा पूर्वावलोकन हो, प्रत्यक्ष ग्राहक उत्पादन होइन।",
        inquiryCta: "यस्तै केही बनाउने सोचमा हुनुहुन्छ?",
        inquirySubjectPrefix: "परियोजना सोधपुछ",
        visitLiveSite: "लाइभ साइट हेर्नुहोस्",
      },
      clock: {
        suffix: "NPT",
      },
      previews: {
        apex: {
          systemLabel: "इन्टरफेस प्रणाली · v1.0",
          titleTop: "साना विवरण।",
          titleAccent: "उत्कृष्ट इन्टरफेस।",
          typographyLabel: "टाइपोग्राफी",
          typographyNote: "सन्तुलित लय र स्केल",
          controlsLabel: "कन्ट्रोलहरू",
          continueLabel: "अगाडि बढ्नुहोस्",
          confirmedLabel: "पुष्टि भयो",
          toggleSwitchLabel: "डेमो स्विच टगल गर्नुहोस्",
          toggleCheckboxLabel: "डेमो चेकबक्स टगल गर्नुहोस्",
        },
        chronos: {
          caption: "स्पेसियल अडियो अध्ययन",
          track: "कहीँ, अलि बिस्तारै।",
          artist: "ध्वनि र गति अवधारणा",
          playLabel: "पूर्वावलोकन गति चलाउनुहोस्",
          pauseLabel: "पूर्वावलोकन गति रोक्नुहोस्",
        },
        verve: {
          category: "दैनिक वस्तुहरू",
          bagLabel: "झोला",
          tagline: "कम, तर विचारशील",
          titleTop: "राम्रा सामग्री।",
          titleAccent: "शान्त सिर्जना।",
          exploreCta: "संग्रह हेर्नुहोस् ›",
          addedCta: "झोलामा थपियो ✓",
          vesselLabel: "पात्र ०१",
        },
      },
    },
  },
};

export function getContent(lang = "en") {
  return translations[lang] ?? translations.en;
}

// Default English exports kept for compatibility across scripts & components
export const {
  siteProfile,
  navLinks,
  heroContent,
  aboutContent,
  projects,
  processSteps,
  services,
  faqs,
  contactContent,
} = translations.en;
