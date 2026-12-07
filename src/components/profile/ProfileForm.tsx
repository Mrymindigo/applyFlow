"use client";

import { useState } from "react";

import AvatarPicker from "@/components/profile/AvatarPicker";
import { useI18n } from "@/context/LocaleContext";
import { DEFAULT_AVATAR, NAME_MAX_LENGTH, type UserProfile } from "@/types/profile";

interface ProfileFormProps {
  initial?: UserProfile | null;
  submitLabel: string;
  onSubmit: (profile: UserProfile) => void;
  /** Shown next to the button after a successful save (settings page). */
  savedMessage?: string | null;
}

/** Name + avatar. Used on the welcome screen and in Settings. */
export default function ProfileForm({ initial, submitLabel, onSubmit, savedMessage }: ProfileFormProps) {
  const { dict } = useI18n();
  const [name, setName] = useState(initial?.name ?? "");
  const [avatarId, setAvatarId] = useState(initial?.avatarId ?? DEFAULT_AVATAR);

  const canSubmit = name.trim().length > 0;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) onSubmit({ name: name.trim(), avatarId });
      }}
      className="flex flex-col gap-5"
    >
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-4 text-xs font-medium text-text-secondary">{dict.profile.avatarLabel}</legend>
        <AvatarPicker value={avatarId} onChange={setAvatarId} />
      </fieldset>

      <label className="block">
        <span className="mb-1 block text-xs font-medium text-text-secondary">{dict.profile.nameLabel}</span>
        <input
          required
          value={name}
          maxLength={NAME_MAX_LENGTH}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.profile.namePlaceholder}
          autoComplete="given-name"
          className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </label>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitLabel}
        </button>
        {/* aria-live so a screen reader announces the confirmation */}
        <span role="status" className="text-sm text-status-offer">{savedMessage}</span>
      </div>
    </form>
  );
}
