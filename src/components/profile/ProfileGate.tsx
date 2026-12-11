"use client";

import type { ReactNode } from "react";

import LanguageSwitcher from "@/components/layout/sidebar/LanguageSwitcher";
import ProfileForm from "@/components/profile/ProfileForm";
import { useI18n } from "@/context/LocaleContext";
import { useProfile } from "@/hooks/useProfile";

/**
 * Shows the app only after a local profile exists.
 * There is no server login: the profile is a name and an avatar stored on this device.
 * While localStorage has not been read yet (server render and hydration) a neutral
 * placeholder is shown, so a returning user never sees the welcome screen flash by.
 */
export default function ProfileGate({ children }: { children: ReactNode }) {
  const { profile, isLoaded, saveProfile } = useProfile();
  const { dict } = useI18n();

  if (!isLoaded) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center" aria-busy="true">
        <span className="text-2xl font-bold text-primary">ApplyFlow</span>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="relative h-full w-full overflow-y-auto">
        <div className="absolute inset-e-4 top-4">
          <LanguageSwitcher />
        </div>

        <main className="flex min-h-full items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-background p-6 md:shadow-[0_8px_30px_rgba(139,92,246,0.18)] sm:p-8">
            <p className="mb-2 text-sm font-bold text-primary">ApplyFlow</p>
            <h1 className="text-2xl font-bold text-text-primary">{dict.profile.welcomeTitle}</h1>
            <p className="mb-6 mt-2 text-sm leading-6 text-text-secondary">{dict.profile.welcomeText}</p>

            <ProfileForm submitLabel={dict.profile.start} onSubmit={saveProfile} />

            <p className="mt-6 text-xs text-text-secondary">{dict.profile.privacy}</p>
          </div>
        </main>
      </div>
    );
  }

  return <>{children}</>;
}
