import type { ExperienceColor, InterviewExperience } from "@/types/interviews";
import { EXPERIENCE_COLORS } from "@/types/interviews";
import { createLocalStore } from "@/storage/createLocalStore";

const EMPTY: InterviewExperience[] = [];
const SCHEMA_VERSION = 1;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeExperience(value: unknown): InterviewExperience | null {
  if (!isRecord(value)) return null;

  const { id, company, position, experience, color, createdAt, updatedAt } = value;

  if (
    typeof id !== "string" ||
    typeof company !== "string" ||
    typeof position !== "string" ||
    typeof experience !== "string" ||
    typeof color !== "string" ||
    !EXPERIENCE_COLORS.includes(color as ExperienceColor) ||
    typeof createdAt !== "string" ||
    typeof updatedAt !== "string"
  ) {
    return null;
  }

  return {
    id,
    company,
    position,
    experience,
    color: color as ExperienceColor,
    createdAt,
    updatedAt,
  };
}

const store = createLocalStore<InterviewExperience[]>({
  key: "applyflow:interview-experiences",
  empty: EMPTY,
  read(parsed) {
    const list = Array.isArray(parsed)
      ? parsed
      : (parsed as { experiences?: unknown } | null)?.experiences;

    if (!Array.isArray(list)) return null;

    return {
      value: list
        .map(normalizeExperience)
        .filter((item): item is InterviewExperience => item !== null),
    };
  },
  write(experiences) {
    return { version: SCHEMA_VERSION, experiences };
  },
});

export const getInterviewExperiences = store.getSnapshot;
export const getInterviewExperiencesServerSnapshot = store.getServerSnapshot;
export const subscribeInterviewExperiences = store.subscribe;
export const setInterviewExperiences = store.set;
