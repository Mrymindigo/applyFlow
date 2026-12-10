export interface InterviewSituationProps {
  href: string;
}

export const EXPERIENCE_COLORS = [
  "indigo",
  "pink",
  "blue",
  "green",
  "yellow",
  "purple",
] as const;

export type ExperienceColor = (typeof EXPERIENCE_COLORS)[number];

export interface InterviewExperience {
  id: string;
  company: string;
  position: string;
  experience: string;
  color: ExperienceColor;
  createdAt: string;
  updatedAt: string;
}

export type NewInterviewExperience = Pick<
  InterviewExperience,
  "company" | "position" | "experience" | "color"
>;