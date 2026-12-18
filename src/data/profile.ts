export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  type: "github" | "linkedin" | "email" | "instagram" | "kaggle" | "wandb";
}

export const profile = {
  fullName: "Debabrata Pritam",
  shortName: "Pritam",
  terminalPrompt: "pritam@portfolio:~$",
  title: "Aspiring AI & ML Engineer · Full-Stack Developer",
  displayTitle: "ASPIRING AI & ML ENGINEER · FULL-STACK DEVELOPER",
  location: "Dhaka, Bangladesh",
  university: "American International University-Bangladesh (AIUB)",
  degree: "Computer Science and Engineering",
  academicPeriod: "Ongoing Undergraduate",

  heroIntroLines: [
    "COMPUTER SCIENCE & ENGINEERING · AIUB",
    "DHAKA, BANGLADESH",
  ],
  brandStatement: "CALM IN CHAOS",
  supportingStatement:
    "A quiet mind. A steady smile. An unstoppable spirit.",
  heroDescription:
    "Exploring intelligent technologies, building meaningful digital experiences, and moving forward through every challenge with curiosity and a smile.",
  heroFocusLine:
    "Interested in NLP, Explainable AI, Trustworthy AI, and modern software engineering.",
  philosophySignOff: "CALM IN CHAOS · THE JOURNEY CONTINUES",

  availability: {
    status: "Learning & Building",
    note: "Open to AI & ML exploration, engineering discussions, and collaborative builds",
    active: true,
  },

  photo: {
    src: "/images/debabrata-pritam-studio.jpg",
    neutralSrc: "/images/debabrata-pritam-neutral.jpg",
    alt: "Debabrata Pritam — Aspiring AI & ML Engineer and Full-Stack Developer",
    width: 1024,
    height: 948,
    caption: "pritam.studio (1024x948)",
  },

  resume: {
    href: "/resume/Debabrata_Pritam_CV.pdf",
    filename: "Debabrata_Pritam_CV.pdf",
    note: "Summary CV available in PDF format and updated as new milestones are verified.",
  },

  aboutIntro: [
    "I am Debabrata Pritam, a Computer Science and Engineering undergraduate at AIUB focused on Artificial Intelligence, Machine Learning, Natural Language Processing, and Full-Stack Development.",
    "My work spans end-to-end web engineering, relational databases, and applied ML experiments, with particular research interest in NLP, Explainable AI, Trustworthy AI, Large Language Models, and Human-AI Interaction.",
    "I enjoy breaking complex technical systems down to clear fundamentals, documenting how things actually work, and learning steadily through every build.",
    "Guided by a calm, resilient mindset under pressure, I approach unfamiliar engineering problems with patience, structure, and continuous curiosity.",
  ],

  engineeringPhilosophy: [
    {
      principle: "Calm Under Complexity",
      detail:
        "Break ambiguous systems into verifiable components, read documentation carefully, and solve root causes rather than symptoms.",
    },
    {
      principle: "Quiet Consistency",
      detail:
        "Treat every project, lab exercise, and research question as deliberate practice toward stronger engineering judgment.",
    },
    {
      principle: "Trustworthy & Explainable AI",
      detail:
        "Pair machine learning capability with clarity, reproducibility, and responsible full-stack delivery.",
    },
  ],

  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Large Language Models",
    "Explainable AI",
    "Trustworthy AI",
    "Human-AI Interaction",
    "Full-Stack Development",
    "Software Engineering",
    "Research and Innovation",
  ],

  // Optional Instagram URL: leave empty until explicitly provided.
  // When set to a valid https:// URL, an Instagram icon renders beside GitHub and LinkedIn
  // (never added to main navigation or as a standalone feed).
  instagramUrl: "",

  socials: [
    {
      label: "GitHub",
      handle: "github.com/PritamHeree",
      href: "https://github.com/PritamHeree",
      type: "github",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/debabrata-pritam",
      href: "https://www.linkedin.com/in/debabrata-pritam/",
      type: "linkedin",
    },
    {
      label: "Email",
      handle: "pritamdebabrata@gmail.com",
      href: "mailto:pritamdebabrata@gmail.com",
      type: "email",
    },
  ] satisfies SocialLink[],

  researchProfiles: [
    {
      label: "Kaggle",
      handle: "kaggle.com/debabratapritam",
      href: "https://www.kaggle.com/debabratapritam",
      type: "kaggle",
    },
    {
      label: "Weights & Biases",
      handle: "wandb.ai/profile/pritamdebabrata",
      href: "https://wandb.ai/profile/pritamdebabrata",
      type: "wandb",
    },
  ] satisfies SocialLink[],
};

export function getActiveSocials(): SocialLink[] {
  const ig = profile.instagramUrl.trim();
  if (/^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._-]+\/?$/i.test(ig)) {
    const handle = ig.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
    return [
      ...profile.socials.slice(0, 2),
      {
        label: "Instagram",
        handle,
        href: ig,
        type: "instagram",
      },
      ...profile.socials.slice(2),
    ];
  }
  return profile.socials;
}
