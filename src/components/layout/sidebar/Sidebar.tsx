'use client'
import { useEffect } from 'react'
import { RxDashboard } from 'react-icons/rx'
import { VscGitStashApply } from 'react-icons/vsc'
import { BiGroup } from 'react-icons/bi'
import { IoCalendarNumberOutline, IoSettingsOutline, IoClose } from 'react-icons/io5'
import Logo from '@/components/Logo'
import SidebarMenuItem from './SidebarMenuItem'
import { useSidebar } from '@/context/SidebarContext'
import { useI18n } from '@/context/LocaleContext'
import LanguageSwitcher from './LanguageSwitcher'




function Sidebar() {
  const { open, closeSidebar } = useSidebar()
  const { dict } = useI18n()

  const menuItems = [
    { title: dict.nav.dashboard, icon: <RxDashboard />, href: '/' },
    { title: dict.nav.applications, icon: <VscGitStashApply />, href: '/applications' },
    { title: dict.nav.interviews, icon: <BiGroup />, href: '/interviews' },
    { title: dict.nav.calendar, icon: <IoCalendarNumberOutline />, href: '/calendar' },
    { title: dict.nav.settings, icon: <IoSettingsOutline />, href: '/setting' },
  ]

  // close menu with Escape
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSidebar()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, closeSidebar])

  return (
    <>
      {/* desktop*/}
      <aside className='sidebar hidden md:flex flex-col gap-10 sticky top-0 h-screen w-60 shrink-0 self-start sidebar-gradient ps-4'>
        <div className='mt-6'>
          <Logo />
        </div>
        <nav className='flex flex-col'>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href} {...item} />
          ))}
        </nav>
     <div className='flex pe-4'>
         <LanguageSwitcher />
     </div>
      </aside>

      <div
        onClick={closeSidebar}
        aria-hidden='true'
        className={`md:hidden fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />

      {/* mobile */}
      <aside
        aria-hidden={!open}
        className={`md:hidden fixed flex flex-col gap-10 inset-y-0 left-0 z-50 w-1/2 min-w-60 bg-primary backdrop-blur-xl border-r border-white/30 shadow-2xl transition-[transform,visibility] duration-300 ease-out ${open ? 'translate-x-0 visible' : '-translate-x-full invisible'}`}
      >
        <div className='flex items-center justify-between mt-6 mx-4'>
          <Logo />
          <button
            type='button'
            aria-label='Close menu'
            onClick={closeSidebar}
            className='text-2xl text-primary-light hover:text-white transition-colors'
          >
            <IoClose />
          </button>
        </div>

        <nav className='flex flex-col ml-4'>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href} {...item} onClick={closeSidebar} />
          ))}
        </nav>
        <div className='flex px-4'>
           <LanguageSwitcher />
        </div>
      </aside>
    </>
  )
}

export default Sidebar
