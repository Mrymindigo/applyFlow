"use client";

import { useEffect, useState, type ReactNode } from "react";

import ProfileForm from "@/components/profile/ProfileForm";
import { useI18n } from "@/context/LocaleContext";
import { useProfile } from "@/hooks/useProfile";
import { Locale } from "@/types/enums/Locale";

function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-background px-6 py-5 shadow-[0_8px_30px_rgba(139,92,246,0.18)] flex flex-col gap-2">
      <h2 className="text-lg font-bold text-text-primary">{title}</h2>
      {hint && <p className="mb-4 mt-1 text-xs text-text-secondary">{hint}</p>}
      {!hint && <div className="mb-4" />}
      {children}
    </section>
  );
}

export default function SettingsView() {
  const { dict, locale, setLocale } = useI18n();
  const { profile, isLoaded, saveProfile, signOut } = useProfile();
  const [saved, setSaved] = useState(false);

  // The "Saved" confirmation disappears by itself.
  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2500);
    return () => clearTimeout(t);
  }, [saved]);

  const s = dict.settings;

  return (
    <div className="mt-8 flex w-full flex-col gap-6">
      <h1 className="text-2xl font-bold text-text-primary">{s.title}</h1>
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center">
        {/* Profile */}
        <Section title={s.profileTitle} hint={s.profileHint}>
          {isLoaded && profile && (
            // key: if the profile changes elsewhere (another tab), the form starts over with the new values
            <ProfileForm
              key={`${profile.name}|${profile.avatarId}`}
              initial={profile}
              submitLabel={dict.common.save}
              savedMessage={saved ? dict.profile.saved : null}
              onSubmit={(p) => {
                if (saveProfile(p)) setSaved(true);
              }}
            />
          )}
        </Section>
        <div className="flex flex-col justify-between gap-8 md:w-[45%] w-full">
          {/* Language */}
          <Section title={s.languageTitle} hint={s.languageHint}>
            <div role="radiogroup" aria-label={s.languageTitle} className="flex gap-3">
              {[Locale.Fa, Locale.En].map((l) => (
                <label key={l} className="cursor-pointer">
                  <input
                    type="radio"
                    name="language"
                    value={l}
                    checked={locale === l}
                    onChange={() => setLocale(l)}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-border bg-surface px-5 py-2 text-sm text-text-primary transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary/60">
                    {dict.languages[l]}
                  </span>
                </label>
              ))}
            </div>
          </Section>

          {/* Sign out */}
          <Section title={dict.profile.signOut} hint={dict.profile.signOutHint}>
            <button
              onClick={signOut}
              className="rounded-full border border-status-rejected px-5 py-2 text-sm font-medium text-status-rejected transition hover:bg-status-rejected-bg"
            >
              {dict.profile.signOut}
            </button>
          </Section>
        </div>
      </div>


    </div>
  );
}
