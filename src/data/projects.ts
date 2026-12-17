export type ProjectCategory =
  | "Featured"
  | "Full-Stack Development"
  | "AI / Machine Learning"
  | "Software Engineering"
  | "Computer Graphics";

export interface Project {
  slug: string;
  title: string;
  year: string;
  tagline: string;
  category: Exclude<ProjectCategory, "Featured">;
  featured?: boolean;
  status: string;
  isPendingRelease?: boolean;
  summary: string;
  overview: string[];
  problemStatement: string;
  motivation: string;
  architecture: string;
  implementation: string[];
  features: string[];
  challenges: string[];
  results: string;
  technologies: string[];
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export const projects: Project[] = [
  {
    slug: "urochithi-me",
    title: "Urochithi.me",
    year: "2026",
    tagline:
      "Personal web platform and custom domain infrastructure configured on GitHub Pages.",
    category: "Full-Stack Development",
    featured: true,
    status: "Custom Domain Configured · Deployment Pending",
    isPendingRelease: true,
    summary:
      "Urochithi.me is my flagship domain-backed web initiative. Direct inspection of PritamHeree/PritamHeree.github.io confirms the configured CNAME (`urochithi.me`) and initial GitHub Pages pipeline while the public web application is still awaiting deployment.",
    overview: [
      "Direct verification of `PritamHeree/PritamHeree.github.io` confirms a clean GitHub Pages setup containing `README.md` (`# PritamHeree.github.io`) and `CNAME` (`urochithi.me`), with GitHub Pages deployment actions configured.",
      "The public application bundle itself has not shipped yet, so `https://urochithi.me` currently awaits full release rather than serving an active web app.",
    ],
    problemStatement:
      "Establishing a permanent, fast-resolving custom web identity with zero hosting bloat and reliable DNS-to-Pages routing.",
    motivation:
      "Building an owned, domain-backed engineering home where upcoming AI/ML and web builds can ship directly under one coherent identity.",
    architecture:
      "Canonical domain routing (`urochithi.me`) bound via GitHub Pages CNAME to `PritamHeree/PritamHeree.github.io`.",
    implementation: [
      "Configured canonical `urochithi.me` CNAME resolution via `PritamHeree/PritamHeree.github.io`.",
      "Structured Next.js + TypeScript portfolio and engineering presentation layer for unified web presence.",
    ],
    features: [
      "Owned custom domain infrastructure (`urochithi.me`)",
      "DNS CNAME routing bound to GitHub Pages",
    ],
    challenges: [
      "Maintaining strict domain resolution clarity and modular release readiness before full application launch.",
    ],
    results:
      "Custom domain routing verified in `PritamHeree/PritamHeree.github.io`; iterative application rollout ongoing.",
    technologies: ["GitHub Pages", "Custom Domain (CNAME)", "DNS Routing"],
    role: "Creator & Developer",
    githubUrl: "https://github.com/PritamHeree/PritamHeree.github.io",
    liveUrl: "https://urochithi.me",
  },
  {
    slug: "khudalagse-food-ordering",
    title: "KhudaLagse? — Online Food Ordering System",
    year: "2026",
    tagline:
      "Full-stack restaurant discovery, cart management, and live order-status web application.",
    category: "Full-Stack Development",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "Built using an object-oriented MVC structure in native PHP with MySQL (PDO), session-backed authentication, admin management tools, and AJAX polling for order status updates.",
    overview: [
      "KhudaLagse? (`WebTech_Project`) is a full-stack web application designed around clean separation of concerns without relying on external PHP frameworks.",
      "It provides customer browsing, cart workflows, order placement, authentication, and administrative order handling backed by a relational MySQL schema.",
    ],
    problemStatement:
      "Structuring a complete multi-role online food ordering workflow (customer ordering and admin fulfillment) with clean MVC separation and secure database access in native PHP.",
    motivation:
      "Deepening full-stack fundamentals—manual routing, PDO prepared statements, password hashing, and asynchronous status updates—before moving to higher-level abstractions.",
    architecture:
      "Object-oriented MVC architecture separating Models (PDO data layer), Controllers (request & auth handling), and Views (HTML5/CSS3 templates), enhanced with Vanilla JS AJAX polling.",
    implementation: [
      "Implemented authentication using PHP `password_hash()` and remember-me token support.",
      "Built MySQL persistence layer via PDO to support safe parameterized queries.",
      "Added periodic Vanilla JS / AJAX polling (10-second interval) for order status synchronization and an admin dashboard.",
    ],
    features: [
      "Restaurant and menu browsing with cart management",
      "User authentication and session handling",
      "Asynchronous order status updates via AJAX polling",
      "Admin dashboard for order management",
    ],
    challenges: [
      "Keeping state synchronized cleanly between relational database updates and client-side status views without heavy frontend frameworks.",
    ],
    results:
      "Completed and published as a public full-stack codebase (`WebTech_Project`) on GitHub.",
    technologies: ["PHP", "MySQL (PDO)", "HTML5", "CSS3", "JavaScript", "AJAX"],
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/PritamHeree/WebTech_Project",
  },
  {
    slug: "schoolpro",
    title: "SchoolPro",
    year: "2026",
    tagline:
      "Secure platform helping high school students engage in personalized, adaptive practice and consistent study routines.",
    category: "Full-Stack Development",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "Designed to give high school students a focused environment for personalized adaptive practice, structured progress, and reliable day-to-day study habits.",
    overview: [
      "SchoolPro is a structured educational software initiative published on GitHub (`PritamHeree/SchoolPro`).",
      "Its core objective is pairing secure platform flows with adaptive student practice modules that encourage steady learning consistency.",
    ],
    problemStatement:
      "Giving students an approachable, distraction-free study platform that adapts practice cadence rather than relying on static worksheets.",
    motivation:
      "Applying clean full-stack architecture toward practical student learning habits and personalized education tools.",
    architecture:
      "Modular full-stack web architecture supporting user authentication, personalized practice sessions, and progress tracking.",
    implementation: [
      "Structured `PritamHeree/SchoolPro` repository around personalized student workflows and adaptive practice goals.",
    ],
    features: [
      "Personalized adaptive practice design",
      "Consistent study-routine workflows",
      "Secure student platform structure",
    ],
    challenges: [
      "Balancing simplicity for high school learners with flexible adaptive session logic.",
    ],
    results: "Published on GitHub (`PritamHeree/SchoolPro`).",
    technologies: ["Full-Stack Web", "Adaptive Practice", "Software Design"],
    role: "Creator & Developer",
    githubUrl: "https://github.com/PritamHeree/SchoolPro",
  },
  {
    slug: "insurance-predictor",
    title: "Insurance Predictor",
    year: "2025",
    tagline:
      "Exploratory machine learning notebook modeling insurance prediction from structured tabular data.",
    category: "AI / Machine Learning",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "An applied machine learning study (`Insurance.ipynb`) paired with tabular dataset `insurance.csv` to explore data preprocessing, feature relationships, and predictive regression workflows.",
    overview: [
      "Insurance Predictor is a Jupyter Notebook-based machine learning project focused on structured tabular prediction.",
      "The repository pairs the `insurance.csv` dataset with an end-to-end exploratory and modeling notebook (`Insurance.ipynb`).",
    ],
    problemStatement:
      "Estimating continuous insurance outcomes from structured demographic and policy-related input features.",
    motivation:
      "Practicing disciplined tabular ML workflows—inspection, preprocessing, feature analysis, and model evaluation—inside reproducible notebooks.",
    architecture:
      "Single-notebook analytical pipeline (`Insurance.ipynb`) ingesting `insurance.csv` for exploratory data analysis and supervised prediction.",
    implementation: [
      "Structured exploratory workflow inside `Insurance.ipynb` using `insurance.csv`.",
    ],
    features: [
      "Reproducible Jupyter Notebook analysis (`Insurance.ipynb`)",
      "Self-contained dataset (`insurance.csv`) for local execution",
    ],
    challenges: [
      "Ensuring feature preprocessing and model evaluation remain transparent and interpretable on tabular inputs.",
    ],
    results:
      "Published as an open Jupyter Notebook repository on GitHub.",
    technologies: ["Python", "Jupyter Notebook", "Tabular ML"],
    role: "ML Developer",
    githubUrl: "https://github.com/PritamHeree/Insurance-Predictor",
  },
  {
    slug: "rent-rooftop",
    title: "Rent Rooftop",
    year: "2024",
    tagline:
      "Object-oriented Java GUI application built for rooftop space rental management.",
    category: "Software Engineering",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "A desktop GUI software engineering project written in Java applying object-oriented design principles to rooftop booking and management.",
    overview: [
      "Rent Rooftop is an object-oriented Java GUI application organized inside the `Rooftop/` package structure.",
      "It demonstrates desktop event-driven programming, modular OOP classes, and user interface workflows.",
    ],
    problemStatement:
      "Organizing rooftop space listings, user interactions, and rental workflows inside a structured object-oriented desktop interface.",
    motivation:
      "Strengthening core OOP design principles—encapsulation, modularity, and GUI state handling—in Java.",
    architecture:
      "Modular Java OOP codebase (`Rooftop/`) separating UI views and domain logic.",
    implementation: [
      "Implemented completely in Java using object-oriented GUI components.",
    ],
    features: [
      "Desktop graphical user interface for rooftop rental workflows",
      "Object-oriented modular class structure",
    ],
    challenges: [
      "Coordinating GUI events and multi-screen state transitions cleanly in pure Java.",
    ],
    results: "Published on GitHub under `PritamHeree/Rent-Rooftop`.",
    technologies: ["Java", "OOP", "Desktop GUI"],
    role: "Software Developer",
    githubUrl: "https://github.com/PritamHeree/Rent-Rooftop",
  },
  {
    slug: "the-golden-hour",
    title: "The Golden Hour",
    year: "2026",
    tagline:
      "Computer Graphics project exploring visual scene composition and atmospheric audio.",
    category: "Computer Graphics",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "A Computer Graphics project developed with Xcode project assets and ambient audio (`ocean.mp3`) exploring atmospheric scene rendering.",
    overview: [
      "The Golden Hour is a Computer Graphics repository containing Xcode project files and ambient ocean audio.",
      "It reflects hands-on experimentation with visual rendering, scene mood, and multimedia integration.",
    ],
    problemStatement:
      "Translating a calm sunset atmosphere into an interactive computer graphics scene with synchronized audio.",
    motivation:
      "Combining technical graphics rendering fundamentals with atmospheric visual storytelling.",
    architecture:
      "Xcode-packaged graphics project (`Project Files.xcodeproj.zip`) paired with audio resource (`ocean.mp3`).",
    implementation: [
      "Packaged graphics scene project files alongside ambient sound integration (`ocean.mp3`).",
    ],
    features: [
      "Custom atmospheric visual scene",
      "Integrated ambient ocean soundscape (`ocean.mp3`)",
    ],
    challenges: [
      "Balancing scene lighting, composition, and pacing to communicate a calm sunset mood.",
    ],
    results: "Completed and archived on GitHub (`PritamHeree/TheGoldenHour`).",
    technologies: ["Computer Graphics", "Xcode", "Audio Integration"],
    role: "Graphics Developer",
    githubUrl: "https://github.com/PritamHeree/TheGoldenHour",
  },
  {
    slug: "dsa-assistant",
    title: "DSA Assistant",
    year: "2026",
    tagline:
      "Lightweight JavaScript utility (`DSA.js`) built for practicing data structures and algorithms.",
    category: "Software Engineering",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "A raw JavaScript project (`DSA.js`, `package.json`) focused on foundational data structures and algorithmic implementation without framework overhead.",
    overview: [
      "DSA Assistant (`DSA-Assistant-Raw-JS-`) is a focused JavaScript codebase dedicated to core data structures and algorithmic practice.",
    ],
    problemStatement:
      "Practicing clean algorithmic logic and problem-solving patterns directly in plain JavaScript.",
    motivation:
      "Building fluency with core algorithms and JavaScript runtime behavior from first principles.",
    architecture: "Minimal Node/JavaScript module (`DSA.js` + `package.json`).",
    implementation: [
      "Implemented algorithmic utilities in vanilla JavaScript (`DSA.js`).",
    ],
    features: [
      "Zero-dependency JavaScript implementation",
      "Focused data structures & algorithms practice",
    ],
    challenges: [
      "Writing readable, edge-case-safe algorithmic code without external helper libraries.",
    ],
    results: "Hosted on GitHub (`PritamHeree/DSA-Assistant-Raw-JS-`).",
    technologies: ["JavaScript", "Data Structures", "Algorithms"],
    role: "Developer",
    githubUrl: "https://github.com/PritamHeree/DSA-Assistant-Raw-JS-",
  },
];

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];
