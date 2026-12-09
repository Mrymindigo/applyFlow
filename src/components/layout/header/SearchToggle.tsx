'use client'

import React, { useEffect, useRef, useState } from 'react'
import { IoSearchOutline } from 'react-icons/io5'
import { useI18n } from '@/context/LocaleContext'
import type { SearchToggleProps } from '@/types/searchBox'

/** Mobile search: an icon that expands into a search box. Stays open while it has text. */
function SearchToggle({ value, onValueChange, placeholder, className = '' }: SearchToggleProps) {
  const { dict } = useI18n()
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const expanded = open || value !== ''

  // When it opens, focus goes to the input
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const handleBlur = () => {
    // Nothing typed: go back to just the icon
    if (value.trim() === '') setOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onValueChange('')
      setOpen(false)
    }
  }

  return (
    <div
      className={`relative h-10 shrink-0 transition-[width] duration-300 ease-out
                  ${expanded ? 'w-44 sm:w-72' : 'w-10'} ${className}`}
    >
      <button
        type='button'
        aria-label={dict.common.search}
        tabIndex={expanded ? -1 : 0}
        onClick={() => setOpen(true)}
        className={`absolute start-0 top-0 z-10 flex h-10 w-10 items-center justify-center text-lg transition-colors duration-200 ${expanded ? 'pointer-events-none bg-transparent text-text-muted' : 'text-text-primary'}`}
      >
        <IoSearchOutline />
      </button>

      <input
        type='search'
        ref={inputRef}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        aria-label={dict.common.search}
        tabIndex={expanded ? 0 : -1}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`h-10 w-full rounded-full border bg-surface ps-10 pe-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition-[opacity,border-color,box-shadow] duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden ${expanded ? 'border-border opacity-100' : 'pointer-events-none border-transparent opacity-0'}`}
      />
    </div>
  )
}

export default SearchToggle
