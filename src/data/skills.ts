export interface SkillCategory {
  id: string;
  title: string;
  commandPath: string;
  description: string;
  items: string[];
  isEditableSlot?: boolean;
  editNote?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "PROGRAMMING",
    commandPath: "/etc/skills/programming",
    description:
      "Core languages used across algorithmic problem solving, systems coursework, and web engineering.",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "C++",
      "C#",
      "Java",
      "PHP",
      "SQL",
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    commandPath: "/etc/skills/ai-ml",
    description:
      "Foundations and active exploration areas in intelligent, agentic, and interpretable systems.",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LLMs",
      "RAG & LangGraph",
      "Explainable AI",
      "Trustworthy AI",
    ],
  },
  {
    id: "fullstack",
    title: "FULL-STACK DEVELOPMENT",
    commandPath: "/etc/skills/full-stack",
    description:
      "End-to-end application architecture from responsive interfaces to relational and document databases.",
    items: [
      "React & Next.js",
      "Node.js & REST APIs",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    id: "frameworks",
    title: "FRAMEWORKS AND LIBRARIES",
    commandPath: "/etc/skills/frameworks",
    description:
      "Verified machine learning, interface, and interactive graphics libraries used across my projects.",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "LangChain",
      "Framer Motion",
      "Three.js",
    ],
  },
  {
    id: "tools",
    title: "DEVELOPMENT TOOLS",
    commandPath: "/etc/skills/tools",
    description:
      "Daily environment for version control, experiment tracking, notebooks, and software builds.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Visual Studio",
      "Jupyter Notebook",
      "Kaggle",
      "Weights & Biases",
    ],
  },
];
