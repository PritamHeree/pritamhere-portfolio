export type AchievementCategory =
  | "Hackathons"
  | "Kaggle Competitions"
  | "Programming Contests"
  | "Datathons"
  | "AI & ML Competitions"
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
  "AI & ML Competitions",
  "Certifications",
  "Other Achievements",
];

// Intentionally empty on live output until candidate entries are verified directly.
// CANDIDATE MILESTONES (confirm exact role, team/submission details, and public evidence before uncommenting):
//
// 1) National Biomed Health ResearchCon (NBHRC) 2025
// {
//   id: "nbhrc-2025",
//   category: "Other Achievements",
//   eventName: "National Biomed Health ResearchCon (NBHRC) 2025",
//   organizer: "Dhaka Medical College Research & Academic Club (DMC-RAC) & Bangladesh Society of Medicine",
//   year: "2025",
//   role: "[Confirm Role before publishing]",
//   verifiedResult: "Presentation — Pending Direct Confirmation Link",
//   summary: "[Add confirmed presentation summary before publishing]",
//   link: "https://www.linkedin.com/in/debabrata-pritam/",
//   linkLabel: "LinkedIn Post Reference",
// }
//
// 2) NeuraHack 2026 (NSUCEC Kaggle Community Competition)
// {
//   id: "neurahack-2026",
//   category: "Hackathons",
//   eventName: "NeuraHack 2026 — Multilingual Anti-Scam Message Classification",
//   organizer: "NSU Computer & Engineering Club (NSUCEC)",
//   year: "2026",
//   role: "[Confirm Role / Team Name before publishing]",
//   verifiedResult: "Pending Verified Kaggle Submission / Leaderboard Evidence",
//   summary: "[Add verified pipeline summary and authentic result without fabricating rank before publishing]",
//   link: "https://www.kaggle.com/debabratapritam",
//   linkLabel: "Kaggle Profile",
// }
export const achievements: AchievementEntry[] = [];
