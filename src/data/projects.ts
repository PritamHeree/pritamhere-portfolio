export type ProjectCategory =
  | "Featured"
  | "Full-Stack Development"
  | "AI / Machine Learning"
  | "Software Engineering"
  | "Computer Graphics";

export interface ProjectCoverMedia {
  src: string;
  alt: string;
  caption: string;
  kind: "artwork" | "screenshot";
}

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
  coverImage?: ProjectCoverMedia;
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
      "Digital keepsakes, sealed letters, personal letter boxes, and art-directed interactive invitations.",
    category: "Full-Stack Development",
    featured: true,
    status: "Live Production Web App",
    isPendingRelease: false,
    summary:
      "UroChithi (urochithi.me) is a live Next.js App Router web application deployed on Vercel where people compose sealed digital letters with wax-seal unboxing, claim personal letter box handles, and design interactive event invitations with live RSVP tracking.",
    overview: [
      "Live at https://urochithi.me, UroChithi brings tactile stationery aesthetics to the web: writers craft sealed digital letters with curated themes, background YouTube soundtracks, and framed photos, then share private links (/l/...) or 9:16 story cards with QR codes.",
      "Beyond sealed letters, the platform includes Personal Letter Boxes (urochithi.me/u/yourname) supporting named or anonymous notes with privacy controls, and a Digital Invitation Studio featuring ceremony itineraries, Google Maps links, and online RSVP attendance tracking.",
      "Production hosting runs on Vercel with custom domain routing and strict Content-Security-Policy headers; the full application source repository is kept private (PritamHeree/PritamHeree.github.io holds only the earlier GitHub Pages CNAME setup).",
    ],
    problemStatement:
      "Everyday messaging apps make heartfelt notes fleeting and easy to bury in chat threads, leaving no calm, memorable space to send or preserve meaningful letters and invitations.",
    motivation:
      "Giving thoughtful words room to breathe—combining careful papercraft art direction, gentle soundscapes, and reliable full-stack engineering into a keepsake experience worth saving and sharing.",
    architecture:
      "Next.js App Router full-stack web application deployed on Vercel at https://urochithi.me, combining dynamic routes (/l/[id], /u/[handle], /letters/new, /invitations/new), Password and Magic Link authentication (/auth/login, /auth/signup), and security headers including CSP and HSTS.",
    implementation: [
      "Built interactive homepage demonstrations covering Sealed Letter unboxing (Classic Ivory, Midnight Navy, Vintage Rose), Personal Letter Box, and Celebration invitation previews.",
      "Implemented dedicated workflows for composing letters (/letters/new), claiming personal handles (/auth/signup), signing in via Password or Magic Link (/auth/login), and creating invitations (/invitations/new).",
      "Configured production Vercel deployment with canonical custom domain urochithi.me, HSTS, Referrer-Policy, X-Content-Type-Options, and Content-Security-Policy headers.",
    ],
    features: [
      "Sealed digital letters with stationery themes, wax-seal unboxing, photo keepsakes, and YouTube soundtrack pairing",
      "Personal Letter Boxes at urochithi.me/u/yourname with anonymous or named submissions and pause controls",
      "Digital Invitation Studio with occasion art direction, itineraries, Google Maps directions, and online RSVP tracking",
      "1080x1920 (9:16) social story card previews paired with scannable QR viewer keys",
    ],
    challenges: [
      "Balancing rich tactile papercraft themes, cinematic intro transitions, and multimedia playback with crisp usability and strict Content-Security-Policy rules.",
    ],
    results:
      "Deployed and accessible live in production at https://urochithi.me on Vercel.",
    technologies: [
      "Next.js (App Router)",
      "TypeScript",
      "Vercel",
      "Custom Domain",
      "Authentication",
      "CSP & Security Headers",
    ],
    role: "Creator & Developer",
    liveUrl: "https://urochithi.me",
    screenshot: {
      src: "/images/projects/urochithi-live.jpg",
      alt: "Live production screenshot of Urochithi.me — Give your feelings somewhere beautiful to live",
      caption:
        "Verified live homepage screenshot captured from https://urochithi.me (deployed on Vercel).",
    },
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
      "KhudaLagse? (WebTech_Project) is a full-stack web application designed around clean separation of concerns without relying on external PHP frameworks.",
      "It provides customer browsing, cart workflows, order placement, authentication, and administrative order handling backed by a relational MySQL schema.",
    ],
    problemStatement:
      "Structuring a complete multi-role online food ordering workflow (customer ordering and admin fulfillment) with clean MVC separation and secure database access in native PHP.",
    motivation:
      "Deepening full-stack fundamentals—manual routing, PDO prepared statements, password hashing, and asynchronous status updates—before moving to higher-level abstractions.",
    architecture:
      "Object-oriented MVC architecture separating Models (PDO data layer), Controllers (request & auth handling), and Views (HTML5/CSS3 templates), enhanced with Vanilla JS AJAX polling.",
    implementation: [
      "Implemented authentication using PHP password_hash() and remember-me token support.",
      "Built a MySQL persistence layer via PDO to support parameterized queries.",
      "Added periodic Vanilla JS / AJAX polling (10-second interval) for order status synchronization alongside an admin dashboard.",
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
      "Completed and published as a public full-stack codebase (WebTech_Project) on GitHub.",
    technologies: ["PHP", "MySQL (PDO)", "HTML5", "CSS3", "JavaScript", "AJAX"],
    role: "Full-Stack Developer",
    githubUrl: "https://github.com/PritamHeree/WebTech_Project",
    coverImage: {
      src: "/images/art/project-khudalagse.jpg",
      alt: "Minimalist dark matte ceramic cloche and obsidian plates set on brushed brass architectural lines",
      caption:
        "Editorial visual plate for KhudaLagse? full-stack PHP MVC ordering system.",
      kind: "artwork",
    },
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
      "SchoolPro is a structured educational software initiative published on GitHub (PritamHeree/SchoolPro).",
      "Its core objective is pairing secure platform flows with adaptive student practice modules that encourage steady learning consistency.",
    ],
    problemStatement:
      "Giving students an approachable, distraction-free study platform that adapts practice cadence rather than relying on static worksheets.",
    motivation:
      "Applying clean full-stack architecture toward practical student learning habits and personalized education tools.",
    architecture:
      "Modular full-stack web architecture supporting user authentication, personalized practice sessions, and progress tracking.",
    implementation: [
      "Structured the PritamHeree/SchoolPro repository around personalized student workflows and adaptive practice goals.",
    ],
    features: [
      "Personalized adaptive practice design",
      "Consistent study-routine workflows",
      "Secure student platform structure",
    ],
    challenges: [
      "Balancing simplicity for high school learners with flexible adaptive session logic.",
    ],
    results: "Published on GitHub (PritamHeree/SchoolPro).",
    technologies: ["Full-Stack Web", "Adaptive Practice", "Software Design"],
    role: "Creator & Developer",
    githubUrl: "https://github.com/PritamHeree/SchoolPro",
    coverImage: {
      src: "/images/art/project-schoolpro.jpg",
      alt: "Ascending moss-sage stone steps, frosted glass plates, and champagne-gold geometric accents",
      caption:
        "Editorial visual plate for SchoolPro adaptive student study platform.",
      kind: "artwork",
    },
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
      "An applied machine learning study (Insurance.ipynb) paired with tabular dataset insurance.csv to explore data preprocessing, feature relationships, and predictive regression workflows.",
    overview: [
      "Insurance Predictor is a Jupyter Notebook-based machine learning project focused on structured tabular prediction.",
      "The repository pairs the insurance.csv dataset with an end-to-end exploratory and modeling notebook (Insurance.ipynb).",
    ],
    problemStatement:
      "Estimating continuous insurance outcomes from structured demographic and policy-related input features.",
    motivation:
      "Practicing disciplined tabular ML workflows—inspection, preprocessing, feature analysis, and model evaluation—inside reproducible notebooks.",
    architecture:
      "Single-notebook analytical pipeline (Insurance.ipynb) ingesting insurance.csv for exploratory data analysis and supervised prediction.",
    implementation: [
      "Structured exploratory workflow inside Insurance.ipynb using insurance.csv.",
    ],
    features: [
      "Reproducible Jupyter Notebook analysis (Insurance.ipynb)",
      "Self-contained dataset (insurance.csv) for local execution",
    ],
    challenges: [
      "Ensuring feature preprocessing and model evaluation remain transparent and interpretable on tabular inputs.",
    ],
    results:
      "Published as an open Jupyter Notebook repository on GitHub.",
    technologies: ["Python", "Jupyter Notebook", "Tabular ML"],
    role: "ML Developer",
    githubUrl: "https://github.com/PritamHeree/Insurance-Predictor",
    coverImage: {
      src: "/images/art/project-insurance.jpg",
      alt: "Translucent azure-blue curved regression wave intersecting champagne-gold parallel planes",
      caption:
        "Editorial visual plate representing tabular regression modeling in Insurance Predictor.",
      kind: "artwork",
    },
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
      "Rent Rooftop is an object-oriented Java GUI application organized inside the Rooftop/ package structure.",
      "It demonstrates desktop event-driven programming, modular OOP classes, and user interface workflows.",
    ],
    problemStatement:
      "Organizing rooftop space listings, user interactions, and rental workflows inside a structured object-oriented desktop interface.",
    motivation:
      "Strengthening core OOP design principles—encapsulation, modularity, and GUI state handling—in Java.",
    architecture:
      "Modular Java OOP codebase (Rooftop/) separating UI views and domain logic.",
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
    results: "Published on GitHub under PritamHeree/Rent-Rooftop.",
    technologies: ["Java", "OOP", "Desktop GUI"],
    role: "Software Developer",
    githubUrl: "https://github.com/PritamHeree/Rent-Rooftop",
    coverImage: {
      src: "/images/art/project-rent-rooftop.jpg",
      alt: "Isometric architectural maquette of a dark slate and glass rooftop terrace warmed by an evening lantern",
      caption:
        "Editorial visual plate for the Rent Rooftop Java OOP desktop GUI application.",
      kind: "artwork",
    },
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
      "A Computer Graphics project developed with Xcode project assets and ambient audio (ocean.mp3) exploring atmospheric scene rendering.",
    overview: [
      "The Golden Hour is a Computer Graphics repository containing Xcode project files and ambient ocean audio.",
      "It reflects hands-on experimentation with visual rendering, scene mood, and multimedia integration.",
    ],
    problemStatement:
      "Translating a calm sunset atmosphere into an interactive computer graphics scene with synchronized audio.",
    motivation:
      "Combining technical graphics rendering fundamentals with atmospheric visual storytelling.",
    architecture:
      "Xcode-packaged graphics project (Project Files.xcodeproj.zip) paired with audio resource ocean.mp3.",
    implementation: [
      "Packaged graphics scene project files alongside ambient sound integration (ocean.mp3).",
    ],
    features: [
      "Custom atmospheric visual scene",
      "Integrated ambient ocean soundscape (ocean.mp3)",
    ],
    challenges: [
      "Balancing scene lighting, composition, and pacing to communicate a calm sunset mood.",
    ],
    results: "Completed and archived on GitHub (PritamHeree/TheGoldenHour).",
    technologies: ["Computer Graphics", "Xcode", "Audio Integration"],
    role: "Graphics Developer",
    githubUrl: "https://github.com/PritamHeree/TheGoldenHour",
  },
  {
    slug: "dsa-assistant",
    title: "DSA Assistant",
    year: "2026",
    tagline:
      "Lightweight JavaScript utility (DSA.js) built for practicing data structures and algorithms.",
    category: "Software Engineering",
    featured: false,
    status: "Public Repository Verified",
    summary:
      "A vanilla JavaScript project (DSA.js, package.json) focused on foundational data structures and algorithmic implementation without framework overhead.",
    overview: [
      "DSA Assistant (DSA-Assistant-Raw-JS-) is a focused JavaScript codebase dedicated to core data structures and algorithmic practice.",
    ],
    problemStatement:
      "Practicing clean algorithmic logic and problem-solving patterns directly in plain JavaScript.",
    motivation:
      "Building fluency with core algorithms and JavaScript runtime behavior from first principles.",
    architecture: "Minimal Node and JavaScript module (DSA.js with package.json).",
    implementation: [
      "Implemented algorithmic utilities in vanilla JavaScript inside DSA.js.",
    ],
    features: [
      "Zero-dependency JavaScript implementation",
      "Focused data structures and algorithms practice",
    ],
    challenges: [
      "Writing readable, edge-case-safe algorithmic code without external helper libraries.",
    ],
    results: "Hosted on GitHub (PritamHeree/DSA-Assistant-Raw-JS-).",
    technologies: ["JavaScript", "Data Structures", "Algorithms"],
    role: "Developer",
    githubUrl: "https://github.com/PritamHeree/DSA-Assistant-Raw-JS-",
    coverImage: {
      src: "/images/art/project-dsa.jpg",
      alt: "Luminous translucent crystal spheres connected as a balanced binary tree in dark charcoal space",
      caption:
        "Editorial visual plate representing hierarchical data structures in DSA Assistant.",
      kind: "artwork",
    },
  },
];

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];
