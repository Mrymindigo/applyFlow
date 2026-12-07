import { AVATAR_IDS, DEFAULT_AVATAR, NAME_MAX_LENGTH, type AvatarId, type UserProfile } from "@/types/profile";

export function isAvatarId(value: unknown): value is AvatarId {
    return AVATAR_IDS.includes(value as AvatarId);
}

/** Turns unknown data into a valid profile, or null (an empty name is not a profile). */
export function normalizeProfile(raw: unknown): UserProfile | null {
    if (typeof raw !== "object" || raw === null) return null;
    const r = raw as Record<string, unknown>;

    const name = typeof r.name === "string" ? r.name.trim().slice(0, NAME_MAX_LENGTH) : "";
    if (!name) return null;

    return { name, avatarId: isAvatarId(r.avatarId) ? r.avatarId : DEFAULT_AVATAR };
}
