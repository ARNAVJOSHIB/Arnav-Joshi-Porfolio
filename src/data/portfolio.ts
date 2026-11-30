export type AssetSourceKind =
  | "authentic-portrait"
  | "authentic-capture"
  | "authentic-brand"
  | "art-directed";

export interface ImageAsset {
  src: string;
  alt: string;
  caption: string;
  sourceKind: AssetSourceKind;
  wide?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categoryMeta: string;
  description: string;
  extendedSummary: string;
  highlights: string[];
  stack: string[];
  galleryPlates: ImageAsset[];
  liveUrl?: string;
  githubUrl?: string;
  statusNote: string;
  architectureNote?: string;
  diagramType?: "chronicle" | "aurelian";
}

export const IMAGES = {
  hero: {
    src: "/images/hero/arnav-hero.webp",
    alt: "Portrait of Arnav Joshi wearing a black formal tuxedo and bow tie under warm editorial studio lighting",
  },
  about: {
    src: "/images/about/about-editorial.webp",
    alt: "Editorial still life of a linen architectural notebook, 35mm rangefinder camera, and brass drafting compass on a deep burgundy plinth",
  },
  skills: {
    src: "/images/skills/skills-editorial.webp",
    alt: "Matte burgundy monolith blocks, brushed brass lens cylinder, and amber prism against a pale butter-yellow backdrop",
  },
  timeline: {
    src: "/images/timeline/milestone-2026.webp",
    alt: "Dark burgundy modular synthesizer, black linen hardcover notebook, and brass calipers on butter yellow",
  },
  direction: [
    {
      src: "/images/direction/strategy-desk.webp",
      alt: "Folded off-white architectural grid sheets, matte burgundy fountain pen, and brushed brass scale ruler on butter yellow",
    },
    {
      src: "/images/direction/cinema-reel.webp",
      alt: "Anodized deep burgundy 16mm film reel, brushed brass light meter, and amber optical filter on butter yellow",
    },
  ],
} as const;

export const SITE = {
  name: "ARNAV JOSHI",
  tagline: "Business. Systems. Finance. Technology. Creativity.",
  heroEyebrow: "BUSINESS · FINANCE · TECHNOLOGY · CREATIVITY",
  heroBio:
    "An independent builder exploring the intersection of business, systems, finance, technology and creative expression.",
  copyrightYear: 2026,
  navLinks: [
    { label: "ABOUT", href: "#about" },
    { label: "WORK", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "JOURNEY", href: "#journey" },
    { label: "CONTACT", href: "#contact" },
  ],
  heroRailLinks: [
    { label: "GH", href: "https://github.com/ARNAVJOSHIB", external: true },
    { label: "LI", href: "https://www.linkedin.com/in/arnav-joshi-a18993351/", external: true },
    { label: "CF", href: "https://the-chronicle-finance.vercel.app/", external: true },
    { label: "OS", href: "https://github.com/ARNAVJOSHIB/Aurelian-OS", external: true },
    { label: "MAIL", href: "#contact", external: false },
  ],
  directChannels: [
    {
      label: "GITHUB",
      value: "github.com/ARNAVJOSHIB",
      href: "https://github.com/ARNAVJOSHIB",
      external: true,
    },
    {
      label: "PORTFOLIO",
      value: "arnav-joshi · editorial edition",
      href: "#hero",
      external: false,
    },
    {
      label: "EMAIL",
      value: "dr.arnavjoshi2006@gmail.com",
      href: "mailto:dr.arnavjoshi2006@gmail.com",
      external: false,
    },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/arnav-joshi-a18993351",
      href: "https://www.linkedin.com/in/arnav-joshi-a18993351/",
      external: true,
    },
  ],
  collaborationAreas: [
    "Digital Products",
    "Financial Technology",
    "Business Research",
    "Product Strategy",
    "Data & Analytics",
    "Creative Projects",
    "Photography",
    "Technology",
  ],
  footerSitemap: [
    { label: "HOME", href: "#hero" },
    { label: "ABOUT ME", href: "#about" },
    { label: "MY WORK", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "JOURNEY", href: "#journey" },
    { label: "CONTACT ME", href: "#contact" },
  ],
  footerDisciplines: [
    "BUSINESS",
    "FINANCE",
    "TECHNOLOGY",
    "ANALYTICS",
    "CREATIVE",
    "PHOTOGRAPHY",
  ],
  footerConnect: [
    { label: "GITHUB · ARNAVJOSHIB", href: "https://github.com/ARNAVJOSHIB", external: true },
    { label: "CHRONICLE FINANCE", href: "https://the-chronicle-finance.vercel.app/", external: true },
    { label: "AURELIAN OS", href: "https://github.com/ARNAVJOSHIB/Aurelian-OS", external: true },
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/arnav-joshi-a18993351/", external: true },
    { label: "dr.arnavjoshi2006@gmail.com", href: "mailto:dr.arnavjoshi2006@gmail.com", external: false },
  ],
  marqueeKeywords: [
    "STRATEGY",
    "FINANCE",
    "TECHNOLOGY",
    "SYSTEMS",
    "CREATIVE",
    "ANALYTICS",
    "IDEAS",
  ],
} as const;

export const ABOUT = {
  heading: "ABOUT ME",
  blocks: {
    whoIAm: {
      number: "01",
      title: "WHO I AM",
      paragraphs: [
        "I am a business student with a strong interest in finance, technology, management, analytical thinking, product development and creative disciplines.",
        "My interests extend beyond conventional business education. I enjoy exploring how technology, financial models, strategy, design and human behaviour interact through curiosity, analysis, experimentation and execution.",
      ],
    },
    myJourney: {
      number: "02",
      title: "MY JOURNEY",
      paragraphs: [
        "My journey has involved exploring multiple disciplines, developing practical projects, participating in academic and extracurricular activities, and building independent digital products.",
        "From business management and finance to programming, digital design, photography, filmmaking, VFX and music, I focus on understanding the mechanisms behind different disciplines and how they work together.",
      ],
    },
    myApproach: {
      number: "03",
      title: "MY APPROACH",
      paragraphs: [
        "I value structured thinking, practical execution, independent learning, experimentation and problem-solving.",
        "I prefer turning concepts into tangible projects rather than limiting exploration to theory — building systems, developing products, understanding markets and creating meaningful digital experiences.",
      ],
    },
    whatIDo: {
      number: "04",
      title: "WHAT I DO",
      paragraphs: [
        "Connecting business frameworks, quantitative analysis, software engineering and visual direction into coherent projects.",
      ],
    },
  },
} as const;

export const SKILLS = {
  heading: "SKILLS &\nCAPABILITIES",
  intro:
    "Multidisciplinary exploration spanning corporate strategy, quantitative financial modelling, full-stack software systems, visual direction and team coordination. Indicators reflect relative self-assessed focus rather than external certifications.",
  disclaimer: "SELF-ASSESSED FOCUS INDICATORS",
  categories: [
    {
      id: "business",
      label: "BUSINESS & MANAGEMENT",
      focusRatio: 84,
      focusTag: "CORE FOCUS",
      items: [
        "Business Strategy",
        "Management",
        "Marketing",
        "Operations",
        "Human Resource Management",
        "Conflict Management",
        "Business Communication",
      ],
    },
    {
      id: "finance",
      label: "FINANCE & ANALYTICS",
      focusRatio: 86,
      focusTag: "CORE FOCUS",
      items: [
        "Financial Analysis",
        "Financial Modelling",
        "Compound Interest Modelling",
        "Discounted Cash Flow",
        "Monte Carlo Simulation",
        "Probabilistic Analysis",
        "Data Interpretation",
      ],
    },
    {
      id: "technology",
      label: "TECHNOLOGY & PRODUCT",
      focusRatio: 82,
      focusTag: "ACTIVE BUILD",
      items: [
        "Python",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "FastAPI",
        "Supabase",
        "API Integration",
        "Product Development",
      ],
    },
    {
      id: "creative",
      label: "CREATIVE",
      focusRatio: 78,
      focusTag: "STUDIO PRACTICE",
      items: [
        "Photography",
        "Film Production",
        "VFX",
        "3D Animation",
        "Music Production",
        "Digital Art Direction",
        "Visual Storytelling",
      ],
    },
    {
      id: "leadership",
      label: "LEADERSHIP & COMMUNICATION",
      focusRatio: 80,
      focusTag: "APPLIED PRACTICE",
      items: [
        "Public Speaking",
        "Team Coordination",
        "Problem Solving",
        "Interpersonal Communication",
        "Conflict Management",
        "Social Media Marketing",
      ],
    },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "chronicle-finance",
    number: "01",
    title: "CHRONICLE FINANCE",
    subtitle: "SIMULATION-DRIVEN FINANCIAL INTELLIGENCE",
    categoryMeta: "FINTECH · BROADSHEET LAB · 2026",
    description:
      "An independent financial intelligence and simulation platform pairing an editorial broadsheet UI with TypeScript quantitative engines, D3/SVG visualizations, and Supabase persistence.",
    extendedSummary:
      "Built as a luxury financial broadsheet (#F8F5EF paper, #182230 navy, #B69B57 gold), Chronicle Finance runs 8 quantitative models in TypeScript (Compound Interest, DCF, Monte Carlo, Geometric Brownian Motion, Value at Risk, Portfolio Optimization, Correlation Matrix, and Volatility Lab) alongside a Kotlin/Jetpack Compose Android companion in the repository.",
    highlights: [
      "8 Implemented TypeScript Models (DCF, Monte Carlo, GBM, VaR, Efficient Frontier)",
      "7 Visualization Systems (Bubble Ledger, Path Cloud, Frontier, Loss Histogram)",
      "Protected Research Gateway via Supabase SSR & Row-Level Security",
      "Native Kotlin / Jetpack Compose Android Companion Module",
      "AI Interpretation Boundary (Editorial Commentary; Never Primary Math)",
      "Documented FastAPI Python Layer in SYSTEM_ARCHITECTURE.md (Planned Backend)",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "D3.js",
      "Framer Motion",
      "Supabase Auth/DB",
      "Kotlin / Compose",
    ],
    galleryPlates: [
      {
        src: "/images/chronicle-finance/dashboard.webp",
        alt: "Authentic live capture of The Chronicle Finance landing page featuring its three-column quantitative broadsheet and research modules",
        caption: "Live Interface Capture · Front Page (/)",
        sourceKind: "authentic-capture",
        wide: true,
      },
      {
        src: "/images/chronicle-finance/about-editorial.webp",
        alt: "Authentic live capture of The Chronicle Finance About page showcasing its masthead, ecosystem note, and evolving system card",
        caption: "Live Interface Capture · Editorial Mission (/about)",
        sourceKind: "authentic-capture",
        wide: true,
      },
      {
        src: "/images/chronicle-finance/gateway.webp",
        alt: "Authentic live capture of The Chronicle Finance Quantitative Research Gateway authentication broadsheet view",
        caption: "Live Interface Capture · Research Gateway (/auth)",
        sourceKind: "authentic-capture",
        wide: true,
      },
      {
        src: "/images/chronicle-finance/brand-mark.webp",
        alt: "Authentic brand emblem of The Chronicle Finance featuring serif typography over archival statistical curves",
        caption: "Repository Brand Emblem (public/LOGO.jpeg)",
        sourceKind: "authentic-brand",
        wide: true,
      },
      {
        src: "/images/chronicle-finance/modeling-still-life.webp",
        alt: "Editorial studio still life of a burgundy leather analytical ledger, stepped bronze prisms, and brass compass needle on butter yellow",
        caption: "Editorial Concept · Quantitative Modelling Study",
        sourceKind: "art-directed",
        wide: true,
      },
    ],
    liveUrl: "https://the-chronicle-finance.vercel.app/",
    githubUrl: "https://github.com/ARNAVJOSHIB/The-Chronicle-Finance",
    statusNote: "LIVE INDEPENDENT PRODUCT",
    architectureNote:
      "Verified against repository source: frontend simulation calculations execute in pure TypeScript (src/features/simulation/models/); FastAPI/Python backend is documented as target architecture in SYSTEM_ARCHITECTURE.md rather than present as a /backend directory.",
    diagramType: "chronicle",
  },
  {
    id: "aurelian-os",
    number: "02",
    title: "AURELIAN OS",
    subtitle: "A COGNITIVE OPERATING SYSTEM",
    categoryMeta: "COGNITIVE KERNEL · ARCH & RFC · 2026",
    description:
      "An independent systems engineering project exploring a local-first personal cognitive operating system built around human agency, formal specifications, and a TypeScript orchestration kernel.",
    extendedSummary:
      "Governed by ADR-001 (Human Operating System), ADR-002 (Local First), and ADR-003 (Agency Over Automation), the repository pairs approved architecture/RFC specifications (ARCH-000, MSS v1.0, RFC-001, RFC-002, SDD-001) with an implemented TypeScript Cognitive Kernel, in-memory Command/Query/Event buses, Engine Registry, and unit test suite.",
    highlights: [
      "Implemented: AurelianKernel State Machine, LocalCommandBus, LocalQueryBus & LocalEventBus",
      "Implemented: LocalEngineRegistry, Playground Stress Engines & 10-Assertion Unit Suite",
      "Specified: ARCH-000 9-Layer Topology Governing Chronicle Subsystems",
      "Specified: RFC-002 Agency Engine Pipeline (Observe → Assess → Recommend → Await User)",
      "Conceptual / Deferred: Agency Engine Runtime, Cognitive Blackboard & UI Dashboard",
    ],
    stack: [
      "TypeScript Kernel",
      "ARCH-000",
      "RFC-001 & RFC-002",
      "ADR-001..003",
      "SDD-001",
    ],
    galleryPlates: [
      {
        src: "/images/aurelian-os/monoliths.webp",
        alt: "Brutalist dark burgundy-bronze architectural monoliths with recessed golden light channels representing AURELIAN OS",
        caption: "Art-Directed Concept · Cognitive Architecture Monoliths",
        sourceKind: "art-directed",
      },
      {
        src: "/images/aurelian-os/systems-flow.webp",
        alt: "Intersecting beveled dark obsidian glass planes, brass grid rods, and amber optical light pathways on deep burgundy",
        caption: "Art-Directed Concept · Kernel Signal & Agency Flow",
        sourceKind: "art-directed",
        wide: true,
      },
    ],
    githubUrl: "https://github.com/ARNAVJOSHIB/Aurelian-OS",
    statusNote: "IMPLEMENTED KERNEL & ARCHITECTURE REPO",
    architectureNote:
      "Source inspection confirms src/kernel/ and src/tests/unit/kernel.test.ts implement Alpha 0.1 kernel orchestration and failure isolation, while higher-order cognitive engines and UI remain documented/conceptual specifications.",
    diagramType: "aurelian",
  },
  {
    id: "quantitative-research",
    number: "03",
    title: "FINANCIAL & ANALYTICAL RESEARCH",
    subtitle: "EVOLVING QUANTITATIVE INQUIRY",
    categoryMeta: "RESEARCH · MODELLING · ONGOING",
    description:
      "Ongoing personal inquiry into financial markets, quantitative modelling, computational finance, market regimes and the intersection of AI with analytical decision-making.",
    extendedSummary:
      "Structured as active working exploration, simulation experiments, and personal study notes rather than completed academic publications—focusing on how stochastic volatility, correlation breakdown, and structured valuation inform clear reasoning under uncertainty.",
    highlights: [
      "Stochastic Market Regime Exploration",
      "Volatility Clustering & Tail Risk Mechanics",
      "Valuation Sensitivity & Cash Flow Structure",
      "Computational Finance Experiments",
      "AI-Assisted Analytical Workflows",
    ],
    stack: ["Python", "Probabilistic Models", "Financial Mathematics", "Data Analysis"],
    galleryPlates: [
      {
        src: "/images/research/quantitative-study.webp",
        alt: "Dark burgundy glass hyperbolic form and frosted crystal spheres casting golden refractive light on a cream plinth",
        caption: "Art-Directed Concept · Probabilistic & Market Inquiry",
        sourceKind: "art-directed",
      },
    ],
    statusNote: "DEVELOPING FIELD OF INQUIRY",
    architectureNote:
      "Presented transparently as active conceptual study and modelling exploration rather than peer-reviewed or published papers.",
  },
  {
    id: "creative-projects",
    number: "04",
    title: "PHOTOGRAPHY, FILM & 3D",
    subtitle: "VISUAL STORYTELLING & PRODUCTION",
    categoryMeta: "CREATIVE STUDIO · VISUAL ARTS",
    description:
      "Independent exploration of editorial photography, cinematography, film editing, visual effects, 3D animation, music production and digital visual direction.",
    extendedSummary:
      "Treating visual composition as a deliberate system of rhythm, lighting, framing, and spatial depth. Photography acts as a primary discipline alongside moving-image experimentation, VFX compositing, 3D studies, and sound design.",
    highlights: [
      "Editorial & Street Photography",
      "Cinematography & Visual Composition",
      "Film Editing & Pacing",
      "Visual Effects (VFX) Compositing",
      "3D Animation & Lighting Studies",
      "Music Production & Sound Design",
    ],
    stack: ["Photography", "Cinematography", "VFX", "3D Animation", "Music Production"],
    galleryPlates: [
      {
        src: "/images/creative/medium-format.webp",
        alt: "Vintage medium-format cinema camera with burgundy leatherette body and prime lens on a seamless pale butter-yellow backdrop",
        caption: "Art-Directed Studio Plate · Replaceable Personal Photography Slot",
        sourceKind: "art-directed",
      },
    ],
    statusNote: "STUDIO PRACTICE (REPLACEABLE PLACEHOLDER)",
    architectureNote:
      "Curated editorial studio placeholder staged cleanly via src/data/portfolio.ts so original photography, film stills, and 3D renders can be dropped in directly without duplicating section visuals.",
  },
];

export const PROCESS = {
  heading: "MY CREATIVE &\nANALYTICAL PROCESS",
  subtitle:
    "Every inquiry moves through a disciplined loop—from grounding in context and breaking down underlying mechanisms to building tangible artefacts and refining through feedback.",
  steps: [
    {
      number: "01",
      title: "OBSERVE",
      description:
        "Understand the problem, identify structural patterns, gather quantitative and qualitative context, and question surface assumptions.",
    },
    {
      number: "02",
      title: "ANALYSE",
      description:
        "Decompose the system into clear components, evaluate constraints, test competing hypotheses and formulate a deliberate approach.",
    },
    {
      number: "03",
      title: "BUILD",
      description:
        "Translate abstract concepts into working implementations—financial models, software architectures, products or visual outputs.",
    },
    {
      number: "04",
      title: "REFINE",
      description:
        "Test against reality, critique hierarchy and edge cases, evaluate behaviour under edge conditions and iterate cleanly.",
    },
  ],
} as const;

export interface DirectionItem {
  id: string;
  title: string;
  description: string;
  level: number;
  threads: string[];
  featuredImages?: readonly { src: string; alt: string }[];
}

export const DIRECTION = {
  heading: "CREATIVE\nDIRECTION",
  ctaLabel: "DISCUSS A PROJECT",
  items: [
    {
      id: "business-strategy",
      title: "BUSINESS & STRATEGY",
      description:
        "Exploring management, business models, organisational systems, strategic thinking and the relationship between decisions and execution.",
      level: 5,
      threads: [
        "ORGANISATIONAL SYSTEMS & INCENTIVES",
        "COMPETITIVE POSITIONING & BUSINESS MODELS",
        "OPERATIONAL WORKFLOWS & MIS THINKING",
        "FROM STRATEGIC THESIS TO EXECUTION",
      ],
    },
    {
      id: "finance",
      title: "FINANCE",
      description:
        "Exploring valuation, financial models, market behaviour, computational finance and quantitative financial decision-making.",
      level: 5,
      threads: [
        "DISCOUNTED CASH FLOW & VALUATION",
        "MONTE CARLO & STOCHASTIC SIMULATION",
        "COMPOUNDING & CAPITAL ALLOCATION",
        "MARKET REGIME & RISK INTERPRETATION",
      ],
    },
    {
      id: "product-technology",
      title: "PRODUCT & TECHNOLOGY",
      description:
        "Building digital products, experimenting with software development, exploring architectures and integrating technology into practical systems.",
      level: 5,
      threads: [
        "NEXT.JS, TYPESCRIPT & REACT INTERFACES",
        "PYTHON & FASTAPI BACKEND SERVICES",
        "RFC-DRIVEN SYSTEM ARCHITECTURE",
        "SUPABASE DATA MODELLING & INTEGRATION",
      ],
      featuredImages: IMAGES.direction,
    },
    {
      id: "data-analytics",
      title: "DATA & ANALYTICS",
      description:
        "Using analytical thinking, structured information, models and computational approaches to understand complex problems.",
      level: 4,
      threads: [
        "PROBABILISTIC DISTRIBUTION INTERPRETATION",
        "DECISION SENSITIVITY & SCENARIO ANALYSIS",
        "STRUCTURED DATA MODELLING",
      ],
    },
    {
      id: "visual-storytelling",
      title: "VISUAL STORYTELLING",
      description:
        "Exploring photography, cinematography, composition, editing and the visual grammar that carries narrative clarity.",
      level: 4,
      threads: [
        "EDITORIAL & STILL-LIFE PHOTOGRAPHY",
        "FRAMING, LIGHT & COLOUR DISCIPLINE",
        "SEQUENCING & RHYTHMIC EDITING",
      ],
    },
    {
      id: "design-experiences",
      title: "DESIGN & DIGITAL EXPERIENCES",
      description:
        "Exploring digital interfaces, typography, information architecture, visual hierarchy and purposeful interaction between form and function.",
      level: 4,
      threads: [
        "EDITORIAL TYPOGRAPHY & GRID SYSTEMS",
        "HIGH-CONTRAST DIGITAL PUBLICATIONS",
        "INTERACTIVE INFORMATION HIERARCHY",
      ],
    },
    {
      id: "film-vfx-3d",
      title: "FILM, VFX & 3D",
      description:
        "Experimenting with filmmaking, visual effects, 3D animation, computer-generated imagery and post-production workflows.",
      level: 4,
      threads: [
        "CINEMATOGRAPHY & NARRATIVE PRODUCTION",
        "VFX COMPOSITING & DIGITAL INTEGRATION",
        "3D SPATIAL LIGHTING & ANIMATION",
      ],
    },
    {
      id: "music",
      title: "MUSIC",
      description:
        "Exploring sound architecture, music production, texture and rhythmic creative experimentation.",
      level: 3,
      threads: [
        "SOUND DESIGN & SYNTHESIS",
        "ARRANGEMENT & RHYTHMIC STRUCTURE",
        "AUDIO-VISUAL MOOD DIRECTION",
      ],
    },
  ] satisfies DirectionItem[],
};

export interface TimelineMilestone {
  id: string;
  year: string;
  yearSuffix?: string;
  heading: string;
  body: string;
  secondaryTag?: string;
  variant: "dark" | "yellow";
}

export const TIMELINE = {
  heading: "BUILT THROUGH\nEXPERIENCE",
  intro:
    "An evolving chronology shaped by scientific foundations, undergraduate business education, campus event coordination, industry exposure, and independent technical and creative builds.",
  milestones: [
    {
      id: "2023-earlier",
      year: "2023",
      yearSuffix: "& EARLIER",
      heading: "FOUNDATIONS",
      body: "Academic foundations, scientific education, analytical thinking and early explorations across computing, visual design and creative expression.",
      variant: "dark",
    },
    {
      id: "2024",
      year: "2024",
      heading: "DISCOVERING BUSINESS",
      body: "Beginning undergraduate business education—exploring business management, marketing, economics, organisational behaviour and structured strategic thinking.",
      variant: "yellow",
    },
    {
      id: "2025",
      year: "2025",
      heading: "BUILDING & EXPLORING",
      body: "Expanding practical work across programming, quantitative finance, digital projects, creative production and college-level event coordination including Ranangan.",
      secondaryTag: "EXTRACURRICULAR · RANANGAN COORDINATION",
      variant: "dark",
    },
    {
      id: "2026",
      year: "2026",
      heading: "BUILDING WITH PURPOSE",
      body: "Developing independent platforms Chronicle Finance and AURELIAN OS alongside hands-on internship exploration at Retrofilm Engineering Services Private Limited across Human Resource Management, Management Information Systems, and Marketing Management.",
      secondaryTag: "INTERNSHIP · RETROFILM ENGINEERING SERVICES PVT. LTD.",
      variant: "dark",
    },
  ] satisfies TimelineMilestone[],
};
