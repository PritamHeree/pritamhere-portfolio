export type BlogCategory =
  | "Artificial Intelligence"
  | "Machine Learning"
  | "NLP"
  | "LLMs"
  | "Explainable AI"
  | "Full-Stack Development"
  | "Software Engineering"
  | "Research Notes"
  | "Technical Tutorials";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    language: string;
    code: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
  published: boolean;
  thumbnail?: string;
  tags: string[];
  sections: BlogSection[];
}

export const blogCategories: BlogCategory[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "NLP",
  "LLMs",
  "Explainable AI",
  "Full-Stack Development",
  "Software Engineering",
  "Research Notes",
  "Technical Tutorials",
];

// Set `published: true` on real articles when ready to publish.
// Unpublished drafts (`published: false`) remain private and are never shown publicly.
export const blogPosts: BlogPost[] = [
  {
    slug: "draft-notes-calm-engineering-explainable-ai",
    title: "[Draft] Notes on Explainable AI & Calm Systems Thinking",
    summary:
      "Private draft template demonstrating the article structure for future research notes and technical write-ups.",
    category: "Explainable AI",
    publishedAt: "Draft",
    readingTime: "4 min read",
    published: false,
    tags: ["Explainable AI", "Draft", "Notes"],
    sections: [
      {
        heading: "Why Explainability Matters",
        paragraphs: [
          "Replace this draft content in src/data/blog.ts and change published to true when you are ready to publish your first article.",
        ],
      },
    ],
  },
];

export const publishedBlogPosts = blogPosts.filter((post) => post.published);
