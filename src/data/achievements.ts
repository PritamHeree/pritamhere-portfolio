export type AchievementCategory =
  | "Hackathons"
  | "Kaggle Competitions"
  | "Programming Contests"
  | "Datathons"
  | "AI/ML Competitions"
  | "Certifications"
  | "Other Achievements";

export interface AchievementEntry {
  id: string;
  category: AchievementCategory;
  eventName: string;
  organizer: string;
  year: string;
  role: string;
  teamInfo?: string;
  verifiedResult: string;
  summary: string;
  link?: string;
  linkLabel?: string;
}

export const achievementCategories: AchievementCategory[] = [
  "Hackathons",
  "Kaggle Competitions",
  "Programming Contests",
  "Datathons",
  "AI/ML Competitions",
  "Certifications",
  "Other Achievements",
];

// Intentionally empty until candidate/unverified entries are confirmed.
// CANDIDATE MILESTONE (LinkedIn public post index — auth-gated during verification;
// confirm role, presentation title, and co-authors before publishing):
// {
//   id: "nbhrc-2025",
//   category: "Other Achievements",
//   eventName: "National Biomed Health ResearchCon (NBHRC) 2025",
//   organizer: "Dhaka Medical College Research & Academic Club (DMC-RAC) & Bangladesh Society of Medicine",
//   year: "2025",
//   role: "[Confirm Role: e.g., Presenter]",
//   verifiedResult: "Presentation — Pending Verification Link",
//   summary: "[Confirm abstract focus and verification URL before publishing]",
//   link: "https://www.linkedin.com/in/debabrata-pritam/",
//   linkLabel: "LinkedIn Post Reference",
// }
export const achievements: AchievementEntry[] = [];
