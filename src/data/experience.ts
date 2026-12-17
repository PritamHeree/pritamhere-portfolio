export type ExperienceCategory =
  | "Education"
  | "Academic & Technical"
  | "Research & Exploration"
  | "Experience & Internships";

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const educationRecord = {
  institution: "American International University-Bangladesh (AIUB)",
  degree: "Computer Science and Engineering",
  location: "Dhaka, Bangladesh",
  // Update start and expected graduation years in src/data/experience.ts.
  period: "Ongoing Undergraduate",
  status: "Active Program",
  focusAreas: [
    "Artificial Intelligence & Machine Learning",
    "Natural Language Processing & Large Language Models",
    "Explainable & Trustworthy AI",
    "Software Engineering & Full-Stack Web Systems",
  ],
  note: "Academic timeline and coursework highlights are kept up to date as verified.",
};

export const experienceItems: ExperienceItem[] = [
  {
    id: "aiub-cse",
    category: "Education",
    title: "Computer Science and Engineering",
    organization: "American International University-Bangladesh (AIUB)",
    location: "Dhaka, Bangladesh",
    period: "Ongoing Undergraduate",
    summary:
      "Undergraduate studies in Computer Science and Engineering with an intentional focus on intelligent systems, software architecture, and analytical problem solving.",
    highlights: [
      "Building core foundations across algorithms, object-oriented design, databases, computer graphics, and web engineering.",
      "Directing independent study toward AI, Machine Learning, NLP, Large Language Models, and Explainable AI.",
    ],
    tags: ["Computer Science", "Software Engineering", "AI/ML Foundations"],
  },
  {
    id: "ai-ml-exploration",
    category: "Research & Exploration",
    title: "Independent AI/ML, NLP & Explainable AI Exploration",
    organization: "Self-Directed Study & Experiments",
    location: "Dhaka, Bangladesh",
    period: "Ongoing",
    summary:
      "Continuous hands-on exploration of machine learning pipelines, deep learning concepts, LLM behavior, and trustworthy/explainable AI principles.",
    highlights: [
      "Developing reproducible experiments in Jupyter Notebook and Kaggle environments.",
      "Studying how explainability and reliability strengthen real-world ML systems.",
    ],
    tags: ["Python", "Jupyter Notebook", "Kaggle", "Explainable AI", "LLMs"],
  },
  {
    id: "academic-systems",
    category: "Academic & Technical",
    title: "Academic & Full-Stack Software Projects",
    organization: "Coursework & Public GitHub Portfolio",
    location: "Dhaka, Bangladesh",
    period: "GitHub Activity Verified",
    summary:
      "Designed and implemented academic and independent engineering projects spanning native PHP MVC web systems, Java OOP GUI software, tabular ML notebooks, and computer graphics.",
    highlights: [
      "Built KhudaLagse? (`WebTech_Project`) using OOP MVC in PHP, MySQL via PDO, and AJAX status polling.",
      "Implemented tabular ML exploration in `Insurance-Predictor` (`Insurance.ipynb`) and OOP desktop software in `Rent-Rooftop`.",
    ],
    tags: ["PHP", "MySQL", "Java", "Python", "JavaScript", "Git"],
  },
];

// Keep formal professional employment/internships empty until verified.
// Add real roles here when ready, and they will appear automatically under "Experience & Internships".
export const professionalExperienceEmptyNote = {
  title: "Industry Experience & Internships",
  description:
    "Currently focused on undergraduate Computer Science studies, independent AI/ML exploration, and building verifiable full-stack software projects. Verified internships and industry roles will be listed here.",
};
