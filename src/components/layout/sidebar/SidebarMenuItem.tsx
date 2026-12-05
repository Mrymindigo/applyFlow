'use client'

import Link from 'next/link'
import type { SidebarMenuItemProps } from '@/types/sidebar'


function SidebarMenuItem({ title, icon, href, onClick }: SidebarMenuItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      // aria-current={active ? "page" : undefined}
      className={`sidebar-item flex gap-2 items-center p-2 text-primary-light cursor-pointer rounded-s-full hover:bg-background hover:text-primary`}
    >
      {icon}
      <span>{title}</span>
    </Link>
  )
}

export default SidebarMenuItem

