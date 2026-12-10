'use client'

import Link from 'next/link'
import Avatar from '@/components/profile/avatars'
import { useI18n } from '@/context/LocaleContext'
import { useProfile } from '@/hooks/useProfile'

/** The user's avatar and name, linking to profile settings. */
export default function Profile() {
  const { dict } = useI18n()
  const { profile } = useProfile()

  return (
    <div className='flex shrink-0 items-center gap-2'>
      {profile && (
        <Link
          href='/setting'
          aria-label={dict.profile.menuLabel}
          className='flex items-center gap-2 rounded-full transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary'
        >
          <Avatar id={profile.avatarId} size={40} />
          <span className='hidden max-w-32 truncate text-text-primary sm:inline'>{profile.name}</span>
        </Link>
      )}
    </div>
  )
}
