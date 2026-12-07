"use client";

import Avatar from "@/components/profile/avatars";
import { useI18n } from "@/context/LocaleContext";
import { format } from "@/dictionary/format";
import { AVATAR_IDS, type AvatarId } from "@/types/profile";
import { formatNumber } from "@/utils/format";

interface AvatarPickerProps {
  value: AvatarId;
  onChange: (id: AvatarId) => void;
}

/**
 * Radio buttons dressed as avatars. Using real <input type="radio"> gives arrow-key
 * navigation and screen-reader support for free; the avatar is just the visible part.
 */
export default function AvatarPicker({ value, onChange }: AvatarPickerProps) {
  const { dict, locale } = useI18n();

  return (
    <div role="radiogroup" aria-label={dict.profile.avatarLabel} className="grid grid-cols-4 gap-3">
      {AVATAR_IDS.map((id, i) => (
        <label key={id} className="cursor-pointer justify-self-center">
          <input
            type="radio"
            name="avatar"
            value={id}
            checked={value === id}
            onChange={() => onChange(id)}
            aria-label={format(dict.profile.avatarOption, { n: formatNumber(i + 1, locale) })}
            className="peer sr-only"
          />
          <span
            className="block rounded-full p-1 ring-2 ring-transparent transition peer-checked:scale-105 peer-checked:ring-primary peer-focus-visible:ring-primary/60 hover:scale-105"
          >
            <Avatar id={id} size={64} />
          </span>
        </label>
      ))}
    </div>
  );
}
