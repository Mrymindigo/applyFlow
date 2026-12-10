export const AVATAR_IDS = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"] as const;
export type AvatarId = (typeof AVATAR_IDS)[number];
export const DEFAULT_AVATAR: AvatarId = "a1";

export const NAME_MAX_LENGTH = 30;

/** The local profile. There is no account or password: it lives only in this browser. */
export interface UserProfile {
    name: string;
    avatarId: AvatarId;
}

export type ExperienceColor =
  | "indigo"
  | "pink"
  | "blue"
  | "green"
  | "yellow"
  | "purple";

export interface InterviewExperience {
  id: string;
  company: string;
  position: string;
  experience: string;
  color: ExperienceColor;
  createdAt: string;
  updatedAt: string;
}

export type NewInterviewExperience = Omit<
  InterviewExperience,
  "id" | "createdAt" | "updatedAt"
>;
