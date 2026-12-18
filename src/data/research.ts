export interface ResearchInterest {
  id: string;
  name: string;
  focus: string;
  stage: string;
}

export interface ResearchStudy {
  id: string;
  title: string;
  domain: string;
  researchProblem: string;
  motivation: string;
  methodology: string;
  modelsOrTools: string[];
  contribution: string;
  currentStatus: string;
  link?: string;
  linkLabel?: string;
  coverImage?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export const researchInterests: ResearchInterest[] = [
  {
    id: "nlp",
    name: "Natural Language Processing (NLP)",
    focus:
      "Extracting structure, intent, and cross-lingual robustness from noisy real-world text.",
    stage: "Active Study",
  },
  {
    id: "xai",
    name: "Explainable AI (XAI)",
    focus:
      "Making model feature attributions and prediction drivers inspectable rather than opaque.",
    stage: "Core Focus",
  },
  {
    id: "trustworthy",
    name: "Trustworthy AI",
    focus:
      "Studying calibration, reliability boundaries, and failure modes before deploying ML outputs.",
    stage: "Core Focus",
  },
  {
    id: "llms",
    name: "Large Language Models (LLMs)",
    focus:
      "Prompt grounding, retrieval-augmented workflows (RAG), and structured agent orchestration.",
    stage: "Applied Exploration",
  },
  {
    id: "ml",
    name: "Machine Learning",
    focus:
      "Clean feature pipelines, baseline discipline, and reproducible tabular & predictive modeling.",
    stage: "Foundation",
  },
  {
    id: "hai",
    name: "Human-AI Interaction",
    focus:
      "Designing calm interfaces where automated reasoning remains legible and under human judgment.",
    stage: "Design Focus",
  },
];

// Only verified exploratory studies and open technical investigations are listed below.
// Unpublished work is explicitly labeled; never claim an unaccepted paper as peer-reviewed or published.
// Candidate milestone (confirm role, paper title, and public link before uncommenting):
// - National Biomed Health ResearchCon (NBHRC) 2025 — DMC-RAC & Bangladesh Society of Medicine
export const researchStudies: ResearchStudy[] = [
  {
    id: "tabular-interpretability-study",
    title: "Interpretable Tabular Modeling & Feature Attribution Study",
    domain: "Explainable AI · Machine Learning",
    researchProblem:
      "Understanding how demographic and policy features drive continuous outcome estimates in structured tabular data without relying on black-box assumptions.",
    motivation:
      "Practicing disciplined baseline inspection, data hygiene, and feature-level transparency prior to scaling model complexity.",
    methodology:
      "Structured exploratory data analysis, distribution profiling, correlation checks, and baseline regression validation inside a reproducible notebook pipeline (Insurance.ipynb with insurance.csv).",
    modelsOrTools: ["Python", "Jupyter Notebook", "Scikit-Learn", "Tabular CSV Pipeline"],
    contribution:
      "Sole developer — assembled the reproducible repository structure, preprocessing checks, and exploratory analysis workflow.",
    currentStatus: "Open Exploratory Repository · Not a Peer-Reviewed Publication",
    link: "https://github.com/PritamHeree/Insurance-Predictor",
    linkLabel: "Inspect Repository",
    coverImage: {
      src: "/images/art/research-xai-v2.jpg",
      alt: "Sliced smoked-obsidian glass cube revealing glowing champagne-gold, silver-blue, and sage feature attribution bars inside",
      caption:
        "Editorial plate — Decomposing tabular signals into interpretable feature attributions.",
    },
  },
  {
    id: "llm-rag-trustworthy-exploration",
    title: "Grounded RAG & Agentic Workflow Exploration",
    domain: "LLMs · NLP · Trustworthy AI",
    researchProblem:
      "Reducing ungrounded completions when large language models operate over multi-step retrieval and user-facing decision tasks.",
    motivation:
      "Bridging AI capability with dependable full-stack engineering so outputs cite verifiable sources and degrade predictably.",
    methodology:
      "Independent prototyping with vector-store retrieval patterns, structured state graphs, and constrained prompt evaluation alongside academic CSE studies at AIUB.",
    modelsOrTools: ["Python", "LangChain", "LangGraph", "PyTorch", "Vector Databases"],
    contribution:
      "Independent researcher & builder — exploring retrieval grounding and trustworthy interaction patterns.",
    currentStatus: "Ongoing Independent Exploration · Unpublished",
    link: "https://github.com/PritamHeree",
    linkLabel: "View GitHub Profile",
    coverImage: {
      src: "/images/art/research-rag-v2.jpg",
      alt: "Arc of frosted-crystal archival tablets projecting fine champagne-gold threads into a central sapphire-slate glass lens",
      caption:
        "Editorial plate — Grounded retrieval nodes and constrained agentic state paths.",
    },
  },
];
