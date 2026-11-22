import React from 'react'
import Image from 'next/image'
import { RiNotification2Line } from 'react-icons/ri'

interface HeaderProps {
  src: string,
  alt: string,
  height: number,
  width: number,
  name: string
}

export default function Profile({ src, alt, name, height, width }: HeaderProps) {
  return (
    <div className='flex shrink-0 items-center gap-3'>
      <button
        type='button'
        aria-label='Notifications'
        className='flex h-10 w-10 items-center justify-center rounded-full text-lg
                   bg-text-muted text-primary-light transition-colors duration-200 hover:bg-primary'
      >
        <RiNotification2Line />
      </button>

      <div className='flex items-center gap-2'>
        <Image
          src={src}
          alt={alt}
          height={height}
          width={width}
          className='rounded-full'
        />
        {/* اسم در موبایل مخفی می‌شود تا جا برای سرچ باز بماند */}
        <span className='hidden sm:inline text-text-primary'>{name}</span>
      </div>
    </div>
  )
}

