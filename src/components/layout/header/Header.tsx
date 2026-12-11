
'use client'

import { RxHamburgerMenu } from 'react-icons/rx'
import Logo from '@/components/Logo'
import Profile from './Profile'
import InterviewReminders from './InterviewReminders'
import SearchInput from './SearchInput'
import SearchToggle from './SearchToggle'
import { useSearch } from '@/context/SearchContext'
import { useSidebar } from '@/context/SidebarContext'
import { useI18n } from '@/context/LocaleContext'
import { useState } from 'react'

function Header() {
  const { open, openSidebar } = useSidebar()
  const { dict } = useI18n()
  const { query, setQuery } = useSearch()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  return (
    <header className='header relative z-30 flex w-full shrink-0 items-center justify-between gap-3 px-4 sm:px-8 my-6'>

      {/* Mobile Search Overlay */}
      {mobileSearchOpen && (
        <div className='absolute inset-0 z-30 flex items-center bg-surface px-4 md:hidden'>
          <SearchToggle
            value={query}
            onValueChange={setQuery}
            placeholder={dict.common.searchPlaceholder}
            isOverlay
            onClose={() => setMobileSearchOpen(false)}
          />
        </div>
      )}

      {/* Left side */}
      <div className='flex flex-1 items-center'>
        <button
          type='button'
          aria-label={dict.nav.openMenu}
          aria-expanded={open}
          onClick={openSidebar}
          className='md:hidden flex h-10 w-10 shrink-0 items-center justify-center text-xl text-text-primary transition-transform duration-150 active:scale-95'
        >
          <RxHamburgerMenu />
        </button>

        <SearchInput
          className='hidden md:block'
          value={query}
          onValueChange={setQuery}
          placeholder={dict.common.searchPlaceholder}
        />

        <div className='md:hidden'>
          {!mobileSearchOpen && (
            <SearchToggle
              value={query}
              onValueChange={setQuery}
              placeholder={dict.common.searchPlaceholder}
              onOpen={() => setMobileSearchOpen(true)}
            />
          )}
        </div>
      </div>

      <div className='md:hidden'>
        <Logo />
      </div>

      <div className='flex shrink-0 items-center gap-2 sm:gap-3'>
        <InterviewReminders />
        <Profile />
      </div>
    </header>
  )
}

export default Header

