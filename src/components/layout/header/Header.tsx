'use client'

import { RxHamburgerMenu } from 'react-icons/rx'
import Profile from './Profile'
import SearchInput from './SearchInput'
import SearchToggle from './SearchToggle'
import LanguageSwitcher from './LanguageSwitcher'
import { useSidebar } from '@/context/ApplicationsContext'
import { useI18n } from '@/context/LocaleContext'

function Header() {
  const { open, openSidebar } = useSidebar()
  const { dict } = useI18n()

  return (
    <header className='header shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 my-6'>
      <div className='flex flex-1 min-w-0 items-center gap-3'>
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
        <SearchInput className='hidden md:block' placeholder={dict.common.searchPlaceholder} />

        {/* mobile searchinput*/}
        <div className='md:hidden'>
          <SearchToggle placeholder={dict.common.searchPlaceholder} />
        </div>
      </div>

      <div className='flex shrink-0 items-center gap-3'>
        <LanguageSwitcher />
        <Profile />
      </div>
    </header>
  )
}

export default Header
