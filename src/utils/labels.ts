import type { Dictionary } from "@/dictionary";

/** Job types are stored as English keys ("Full-Time") and translated only when shown. */
export function jobTypeLabel(dict: Dictionary, type?: string): string {
  if (!type) return "";
  return (dict.jobType as Record<string, string>)[type] ?? type;
}
