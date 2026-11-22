'use client'

import React, { useEffect, useRef, useState } from 'react'
import { IoSearchOutline } from 'react-icons/io5'

type SearchToggleProps = React.InputHTMLAttributes<HTMLInputElement>

function SearchToggle({ className = '', ...props }: SearchToggleProps) {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // وقتی باز شد، فوکوس برود روی input
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // اگر چیزی نوشته نشده، دوباره فقط آیکون بماند
    if (e.currentTarget.value.trim() === '') setOpen(false)
    props.onBlur?.(e)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.currentTarget.value = ''
      setOpen(false)
    }
    props.onKeyDown?.(e)
  }

  return (
    <div
      className={`relative h-10 shrink-0 transition-[width] duration-300 ease-out
                  ${open ? 'w-44 sm:w-72' : 'w-10'} ${className}`}
    >
      <button
        type='button'
        aria-label='Search'
        tabIndex={open ? -1 : 0}
        onClick={() => setOpen(true)}
        className={`absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center text-lg transition-colors duration-200 ${open ? 'pointer-events-none bg-transparent text-text-muted' : 'text-text-primary'}`}
      >
        <IoSearchOutline />
      </button>

      <input
        type='search'
        placeholder='Search...'
        {...props}
        ref={inputRef}
        tabIndex={open ? 0 : -1}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`h-10 w-full rounded-full border bg-surface pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-[opacity,border-color,box-shadow] duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden ${open ? 'border-border opacity-100' : 'pointer-events-none border-transparent opacity-0'}`}
      />
    </div>
  )
}

export default SearchToggle
