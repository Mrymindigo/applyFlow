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

function Header() {
  const { open, openSidebar } = useSidebar()
  const { dict } = useI18n()
  const { query, setQuery } = useSearch()

  return (
    <header className='header w-full shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 my-6'>
      <div className='flex flex-1 items-center'>
        {/*: mobile hamburger*/}
        <button
          type='button'
          aria-label={dict.nav.openMenu}
          aria-expanded={open}
          onClick={openSidebar}
          className='md:hidden flex h-10 w-10 shrink-0 items-center justify-center text-xl text-text-primary transition-transform duration-150 active:scale-95'>
          <RxHamburgerMenu />
        </button>

        {/* searchinput*/}
        <SearchInput className='hidden md:block' value={query} onValueChange={setQuery} placeholder={dict.common.searchPlaceholder} />

        {/* mobile searchinput*/}
        <div className='md:hidden'>
          <SearchToggle value={query} onValueChange={setQuery} placeholder={dict.common.searchPlaceholder} />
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
