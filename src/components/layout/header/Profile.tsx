'use client'

import Link from 'next/link'
import { RiNotification2Line } from 'react-icons/ri'
import Avatar from '@/components/profile/avatars'
import { useI18n } from '@/context/LocaleContext'
import { useProfile } from '@/hooks/useProfile'

/** Notifications button + the person's avatar and name (links to Settings, where both can be changed). */
export default function Profile() {
  const { dict } = useI18n()
  const { profile } = useProfile()

  return (
    <div className='flex shrink-0 items-center gap-2'>
      <button
        type='button'
        aria-label={dict.common.notifications}
        className='flex h-10 w-10 items-center justify-center rounded-full text-lg  text-primary transition-colors duration-200 hover:bg-primary-hover hover:text-primary-light'
      >
        <RiNotification2Line />
      </button>

      {profile && (
        <Link
          href='/setting'
          aria-label={dict.profile.menuLabel}
          className='flex items-center gap-2 rounded-full transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary'
        >
          <Avatar id={profile.avatarId} size={40} />
          {/* hide name in mobile mode */}
          <span className='hidden max-w-32 truncate text-text-primary sm:inline'>{profile.name}</span>
        </Link>
      )}
    </div>
  )
}
