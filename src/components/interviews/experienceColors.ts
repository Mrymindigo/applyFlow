import type { ExperienceColor } from "@/types/interviews";

export const EXPERIENCE_COLOR_STYLES: Record<
  ExperienceColor,
  { card: string; swatch: string; ring: string }
> = {
  indigo: {
    card: "bg-indigo-50 border-indigo-100",
    swatch: "bg-indigo-200",
    ring: "ring-indigo-500",
  },
  pink: {
    card: "bg-pink-50 border-pink-100",
    swatch: "bg-pink-200",
    ring: "ring-pink-500",
  },
  blue: {
    card: "bg-sky-50 border-sky-100",
    swatch: "bg-sky-200",
    ring: "ring-sky-500",
  },
  green: {
    card: "bg-emerald-50 border-emerald-100",
    swatch: "bg-emerald-200",
    ring: "ring-emerald-500",
  },
  yellow: {
    card: "bg-amber-50 border-amber-100",
    swatch: "bg-amber-200",
    ring: "ring-amber-500",
  },
  purple: {
    card: "bg-purple-50 border-purple-100",
    swatch: "bg-purple-200",
    ring: "ring-purple-500",
  },
};
