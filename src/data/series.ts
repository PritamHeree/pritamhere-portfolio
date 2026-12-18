export type ProfileId = "debabrata" | "recruiter" | "developer" | "explorer";

export type SectionId =
  | "about"
  | "originals"
  | "research"
  | "picks"
  | "skills"
  | "journey"
  | "story";

export interface ViewerProfile {
  id: ProfileId;
  name: string;
  badge?: string;
  blurb: string;
  color: string;
  glyph: string;
  imageSrc: string;
  order: SectionId[];
}

export const viewerProfiles: ViewerProfile[] = [
  {
    id: "debabrata",
    name: "Pritam",
    badge: "MAIN",
    blurb: "Calm in Chaos · Full story in sequence",
    color: "#829AA8",
    glyph: "DP",
    imageSrc: "/images/personas/persona-pritam.jpg",
    order: [
      "originals",
      "about",
      "research",
      "picks",
      "skills",
      "journey",
      "story",
    ],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    blurb: "Builds, resume dossier & skills first",
    color: "#D5B68E",
    glyph: "CV",
    imageSrc: "/images/personas/persona-recruiter.jpg",
    order: [
      "originals",
      "story",
      "skills",
      "research",
      "picks",
      "journey",
      "about",
    ],
  },
  {
    id: "developer",
    name: "Engineer",
    blurb: "Codebases, architecture & stack first",
    color: "#C5CBC9",
    glyph: "</>",
    imageSrc: "/images/personas/persona-engineer.jpg",
    order: [
      "originals",
      "skills",
      "picks",
      "research",
      "journey",
      "story",
      "about",
    ],
  },
  {
    id: "explorer",
    name: "Explorer",
    blurb: "Discovery, research & journey first",
    color: "#788F7B",
    glyph: "EX",
    imageSrc: "/images/personas/persona-explorer.jpg",
    order: [
      "research",
      "picks",
      "originals",
      "journey",
      "about",
      "skills",
      "story",
    ],
  },
];

export interface PosterPalette {
  bg1: string;
  bg2: string;
  bg3: string;
  accent: string;
}

export const sectionMeta: Record<
  SectionId,
  { card: string; meta: string; palette: PosterPalette; imageSrc?: string }
> = {
  originals: {
    card: "Originals",
    meta: "7 Builds · 1 Live App",
    imageSrc: "/images/projects/urochithi-live.jpg",
    palette: {
      bg1: "#11171B",
      bg2: "#263845",
      bg3: "#151B20",
      accent: "#D5B68E",
    },
  },
  about: {
    card: "The Pilot",
    meta: "AIUB · Calm Ethos",
    imageSrc: "/images/art/calm-sanctuary.jpg",
    palette: {
      bg1: "#141D1B",
      bg2: "#2B3D37",
      bg3: "#11171B",
      accent: "#788F7B",
    },
  },
  research: {
    card: "Research Lab",
    meta: "NLP · XAI · LLMs",
    imageSrc: "/images/art/research-xai.jpg",
    palette: {
      bg1: "#111820",
      bg2: "#1E3446",
      bg3: "#0F1419",
      accent: "#829AA8",
    },
  },
  picks: {
    card: "Top Picks",
    meta: "Curated Highlights",
    imageSrc: "/images/art/lens-recruiter.jpg",
    palette: {
      bg1: "#1C1814",
      bg2: "#3B2D1F",
      bg3: "#131618",
      accent: "#D5B68E",
    },
  },
  skills: {
    card: "Skill Universe",
    meta: "5 Core Genres",
    imageSrc: "/images/art/lens-engineer.jpg",
    palette: {
      bg1: "#141B20",
      bg2: "#20303B",
      bg3: "#11171B",
      accent: "#C5CBC9",
    },
  },
  journey: {
    card: "My Journey",
    meta: "3 Seasons",
    imageSrc: "/images/art/project-rent-rooftop.jpg",
    palette: {
      bg1: "#151B1E",
      bg2: "#28353D",
      bg3: "#101417",
      accent: "#829AA8",
    },
  },
  story: {
    card: "Resume Dossier",
    meta: "Inspect & PDF",
    imageSrc: "/images/art/research-rag.jpg",
    palette: {
      bg1: "#181C18",
      bg2: "#2B342C",
      bg3: "#11171B",
      accent: "#D5B68E",
    },
  },
};

export const projectPosterPalettes: Record<
  string,
  { palette: PosterPalette; genre: string }
> = {
  "urochithi-me": {
    genre: "Flagship Initiative",
    palette: {
      bg1: "#121820",
      bg2: "#283E4F",
      bg3: "#101418",
      accent: "#D5B68E",
    },
  },
  "khudalagse-food-ordering": {
    genre: "Full-Stack MVC",
    palette: {
      bg1: "#191512",
      bg2: "#3B2B1E",
      bg3: "#121518",
      accent: "#D5B68E",
    },
  },
  schoolpro: {
    genre: "Adaptive Learning",
    palette: {
      bg1: "#121B17",
      bg2: "#233C31",
      bg3: "#101518",
      accent: "#788F7B",
    },
  },
  "insurance-predictor": {
    genre: "ML Notebook",
    palette: {
      bg1: "#111821",
      bg2: "#1F364C",
      bg3: "#0F1418",
      accent: "#829AA8",
    },
  },
  "rent-rooftop": {
    genre: "Java OOP GUI",
    palette: {
      bg1: "#16191D",
      bg2: "#2C353F",
      bg3: "#101316",
      accent: "#C5CBC9",
    },
  },
  "the-golden-hour": {
    genre: "Graphics Scene",
    palette: {
      bg1: "#1D1712",
      bg2: "#47331D",
      bg3: "#121417",
      accent: "#D5B68E",
    },
  },
  "dsa-assistant": {
    genre: "Core Algorithms",
    palette: {
      bg1: "#13191B",
      bg2: "#22343B",
      bg3: "#101417",
      accent: "#829AA8",
    },
  },
};

export interface Episode {
  code: string;
  title: string;
  runtime: string;
  description: string;
  tags: string[];
  palette: PosterPalette;
  imageSrc?: string;
}

export interface Season {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
}

export const seriesSeasons: Season[] = [
  {
    number: 1,
    title: "CS Foundations",
    period: "AIUB · Early Modules",
    synopsis:
      "Grounding core Computer Science principles—object-oriented architecture, desktop interfaces, and algorithmic reasoning—at American International University-Bangladesh.",
    episodes: [
      {
        code: "S01 E01",
        title: "Computer Science Core",
        runtime: "AIUB · B.Sc. CSE",
        description:
          "Pursuing undergraduate studies in Computer Science and Engineering in Dhaka with deliberate attention to first principles.",
        tags: ["Algorithms", "Data Structures", "C++", "Java"],
        palette: sectionMeta.about.palette,
        imageSrc: "/images/art/calm-sanctuary.jpg",
      },
      {
        code: "S01 E02",
        title: "Rent Rooftop",
        runtime: "2024 · Java OOP",
        description:
          "Designed a modular Java desktop GUI application organizing rooftop rental logic through event-driven OOP abstractions.",
        tags: ["Java", "OOP", "Desktop GUI"],
        palette: projectPosterPalettes["rent-rooftop"].palette,
        imageSrc: "/images/art/project-rent-rooftop.jpg",
      },
      {
        code: "S01 E03",
        title: "Git Workflow Discipline",
        runtime: "2025 · Lab & Version Control",
        description:
          "Structured branch workflows, clean history hygiene, and collaborative repository practices across public coursework repos.",
        tags: ["Git", "GitHub", "Software Engineering"],
        palette: sectionMeta.journey.palette,
        imageSrc: "/images/art/lens-engineer.jpg",
      },
    ],
  },
  {
    number: 2,
    title: "Full-Stack Craft",
    period: "2025–2026 · Systems",
    synopsis:
      "Shipping complete end-to-end applications across relational databases, authentication flows, interactive graphics, and frameworkless logic.",
    episodes: [
      {
        code: "S02 E01",
        title: "KhudaLagse? MVC",
        runtime: "2026 · PHP & MySQL",
        description:
          "Built a full-stack online food ordering platform in pure OOP MVC PHP with PDO prepared queries and 10s AJAX order polling.",
        tags: ["PHP", "MySQL (PDO)", "AJAX", "MVC"],
        palette: projectPosterPalettes["khudalagse-food-ordering"].palette,
        imageSrc: "/images/art/project-khudalagse.jpg",
      },
      {
        code: "S02 E02",
        title: "SchoolPro Platform",
        runtime: "2026 · Adaptive Study",
        description:
          "Created a structured study web platform empowering high school students with personalized practice and consistent habits.",
        tags: ["Full-Stack", "Adaptive Practice", "Web"],
        palette: projectPosterPalettes["schoolpro"].palette,
        imageSrc: "/images/art/project-schoolpro.jpg",
      },
      {
        code: "S02 E03",
        title: "The Golden Hour",
        runtime: "2026 · Graphics & Audio",
        description:
          "Combined visual scene lighting and ambient ocean audio (ocean.mp3) into an atmospheric computer graphics composition.",
        tags: ["Graphics", "Xcode", "Audio"],
        palette: projectPosterPalettes["the-golden-hour"].palette,
      },
    ],
  },
  {
    number: 3,
    title: "Intelligence & Research",
    period: "Ongoing · AI & ML",
    synopsis:
      "Deepening exploration into tabular interpretability, retrieval-augmented generation (RAG), NLP, Trustworthy AI, and Urochithi.me.",
    episodes: [
      {
        code: "S03 E01",
        title: "Insurance Predictor",
        runtime: "2025 · Tabular ML",
        description:
          "Exploratory supervised regression study (Insurance.ipynb + insurance.csv) inspecting demographic feature attribution.",
        tags: ["Python", "Jupyter", "Regression"],
        palette: projectPosterPalettes["insurance-predictor"].palette,
        imageSrc: "/images/art/project-insurance.jpg",
      },
      {
        code: "S03 E02",
        title: "Explainable & RAG Workflows",
        runtime: "Ongoing · Exploration",
        description:
          "Independent experiments with LangChain, LangGraph, grounded retrieval, and Human-AI reliability principles.",
        tags: ["NLP", "LLMs", "XAI", "LangGraph"],
        palette: sectionMeta.research.palette,
        imageSrc: "/images/art/research-rag.jpg",
      },
      {
        code: "S03 E03",
        title: "Urochithi.me",
        runtime: "2026 · Live on Vercel",
        description:
          "Shipped UroChithi live at urochithi.me: sealed digital letters, personal letter boxes, and art-directed interactive invitations.",
        tags: ["Next.js", "Vercel", "Custom Domain"],
        palette: projectPosterPalettes["urochithi-me"].palette,
        imageSrc: "/images/projects/urochithi-live.jpg",
      },
    ],
  },
];

export const topPicks: Array<{
  label: string;
  title: string;
  detail: string;
  palette: PosterPalette;
  href: string;
  imageSrc?: string;
}> = [
  {
    label: "LIVE WEB APP",
    title: "Urochithi.me",
    detail: "Digital keepsakes, sealed letters, letter boxes & invitations.",
    palette: projectPosterPalettes["urochithi-me"].palette,
    href: "/projects/urochithi-me",
    imageSrc: "/images/projects/urochithi-live.jpg",
  },
  {
    label: "RESEARCH TRACK",
    title: "Explainable AI",
    detail: "Making predictions legible and inspectable rather than black-box.",
    palette: sectionMeta.research.palette,
    href: "/research",
    imageSrc: "/images/art/research-xai.jpg",
  },
  {
    label: "FULL-STACK MVC",
    title: "KhudaLagse?",
    detail: "Native PHP MVC ordering engine with MySQL PDO & live AJAX poll.",
    palette: projectPosterPalettes["khudalagse-food-ordering"].palette,
    href: "/projects/khudalagse-food-ordering",
    imageSrc: "/images/art/project-khudalagse.jpg",
  },
  {
    label: "ED-TECH 2026",
    title: "SchoolPro",
    detail: "Adaptive student practice workflows built for steady study routines.",
    palette: projectPosterPalettes["schoolpro"].palette,
    href: "/projects/schoolpro",
    imageSrc: "/images/art/project-schoolpro.jpg",
  },
  {
    label: "TABULAR ML",
    title: "Insurance ML",
    detail: "Reproducible supervised regression notebook on insurance.csv.",
    palette: projectPosterPalettes["insurance-predictor"].palette,
    href: "/projects/insurance-predictor",
    imageSrc: "/images/art/project-insurance.jpg",
  },
  {
    label: "APPLIED AI",
    title: "RAG & LLMs",
    detail: "Grounded retrieval & multi-step LangGraph agent exploration.",
    palette: sectionMeta.about.palette,
    href: "/research",
    imageSrc: "/images/art/research-rag.jpg",
  },
  {
    label: "GRAPHICS",
    title: "Golden Hour",
    detail: "Atmospheric lighting & coastal ocean audio scene composition.",
    palette: projectPosterPalettes["the-golden-hour"].palette,
    href: "/projects/the-golden-hour",
  },
  {
    label: "OOP SYSTEM",
    title: "Rent Rooftop",
    detail: "Object-oriented desktop Java GUI rental management workflow.",
    palette: projectPosterPalettes["rent-rooftop"].palette,
    href: "/projects/rent-rooftop",
    imageSrc: "/images/art/project-rent-rooftop.jpg",
  },
];

export const skillEvidence: Record<string, string> = {
  Python: "Powers tabular regression studies in Insurance Predictor and AI & ML notebooks.",
  TypeScript: "Drives strict type safety across this Next.js App Router portfolio.",
  JavaScript: "Used in DSA Assistant, AJAX order polling (KhudaLagse?), and web UI.",
  "C++": "Core university algorithmic coursework and problem-solving foundations at AIUB.",
  "C#": "Object-oriented coursework and Visual Studio development workflows.",
  Java: "Built desktop event-driven GUI architecture inside Rent Rooftop.",
  PHP: "Engineered complete authentication & MVC routing in KhudaLagse? (WebTech_Project).",
  SQL: "Modeled relational schemas and parameterized PDO queries for KhudaLagse?.",
  "Machine Learning": "Explored end-to-end preprocessing & evaluation in Insurance Predictor.",
  "Deep Learning": "Studied alongside PyTorch and TensorFlow in self-directed AI exploration.",
  NLP: "Primary research interest targeting robust multilingual text understanding.",
  LLMs: "Independent prototyping with grounded prompting and agentic reasoning.",
  "RAG & LangGraph": "Investigated multi-step retrieval and state graphs (listed on GitHub README).",
  "Explainable AI": "Core lens guiding feature-attribution inspection and model clarity.",
  "Trustworthy AI": "Focusing on failure boundaries and calibrated human-centered outputs.",
  "React & Next.js": "Powers the multi-route App Router architecture and 3D hero stage here.",
  "Node.js & REST APIs": "Used in server validation routes (/api/contact) and web service workflows.",
  PostgreSQL: "Relational database skill tracked across full-stack engineering stacks.",
  MySQL: "Relational storage engine backing KhudaLagse? via PHP PDO.",
  MongoDB: "Document persistence stack included across modern JavaScript architectures.",
  PyTorch: "Deep learning framework verified in my public GitHub AI & ML stack.",
  TensorFlow: "Neural prototyping toolkit verified in my public GitHub profile.",
  "Scikit-Learn": "Classical ML modeling & preprocessing library for tabular experiments.",
  LangChain: "Retrieval & orchestration toolkit explored for grounded LLM pipelines.",
  "Framer Motion": "Drives pinned horizontal scroll, spring physics, and modal transitions here.",
  "Three.js": "Renders The Quiet Orbit 3D gyroscope stage behind my hero portrait.",
  Git: "Daily branch hygiene across coursework, lab tests, and open GitHub repos.",
  GitHub: "Hosts all 13 public repositories plus PritamHeree.github.io CNAME configuration.",
  "VS Code": "Primary editor for TypeScript, Python, Web Tech, and portfolio authoring.",
  "Visual Studio": "Used for C# desktop and structured academic coursework builds.",
  "Jupyter Notebook": "Environment used for exploratory analysis inside Insurance.ipynb.",
  Kaggle: "Public profile active for ML community competitions and datasets.",
  "Weights & Biases": "Registered ML portfolio profile aligned with reproducible tracking.",
};

export const introSlides = [
  {
    kicker: "Origin",
    title: "DEBABRATA PRITAM",
    lines: [
      "American International University-Bangladesh (AIUB)",
      "Computer Science and Engineering · Dhaka, Bangladesh.",
    ],
    chips: ["Aspiring AI & ML Engineer", "Full-Stack Developer"],
  },
  {
    kicker: "Philosophy",
    title: "CALM IN CHAOS",
    lines: [
      "A quiet mind. A steady smile. An unstoppable spirit.",
      "Every complex system becomes manageable when broken cleanly into fundamentals.",
    ],
    chips: ["Curiosity", "Patience", "Precision"],
  },
  {
    kicker: "Engineering",
    title: "7 VERIFIED BUILDS",
    lines: [
      "Live flagship web app Urochithi.me alongside SchoolPro, KhudaLagse? PHP MVC, and Java GUI builds.",
      "Clean structure from relational schemas up to interactive WebGL interfaces.",
    ],
    chips: ["Next.js", "TypeScript", "PHP / MySQL", "Java"],
  },
  {
    kicker: "Research",
    title: "EXPLAINABLE & TRUSTWORTHY AI",
    lines: [
      "Exploring NLP, Large Language Models, RAG workflows, and Human-AI Interaction.",
      "Building systems that explain their reasoning rather than hiding behind black boxes.",
    ],
    chips: ["NLP", "XAI", "LLMs", "PyTorch"],
  },
  {
    kicker: "Connect",
    title: "LET'S BUILD MEANINGFULLY",
    lines: [
      "Open to research discussions, internships, and collaborative software projects.",
      "pritamdebabrata@gmail.com",
    ],
    chips: ["GitHub", "LinkedIn", "Kaggle"],
  },
];
