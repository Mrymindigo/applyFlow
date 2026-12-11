
'use client'

import React, { useEffect, useRef } from 'react'
import { IoSearchOutline } from 'react-icons/io5'
import { IoClose } from 'react-icons/io5'
import { useI18n } from '@/context/LocaleContext'
import type { SearchToggleProps } from '@/types/searchBox'

interface Props extends SearchToggleProps {
  isOverlay?: boolean
  onOpen?: () => void
  onClose?: () => void
}

function SearchToggle({
  value,
  onValueChange,
  placeholder,
  className = '',
  isOverlay = false,
  onOpen,
  onClose,
}: Props) {
  const { dict } = useI18n()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOverlay) inputRef.current?.focus()
  }, [isOverlay])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClose?.()
      inputRef.current?.blur()
    }
  }

  if (!isOverlay) {
    return (
      <button
        type='button'
        aria-label={dict.common.search}
        onClick={onOpen}
        className={`flex h-10 w-10 items-center justify-center text-lg text-text-primary ${className}`}
      >
        <IoSearchOutline />
      </button>
    )
  }

  return (
    <div className='flex w-full items-center gap-2'>
      <IoSearchOutline
        size={20}
        className='shrink-0 text-text-muted'
      />

      <input
        ref={inputRef}
        type='search'
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        aria-label={dict.common.search}
        onKeyDown={handleKeyDown}
        className='h-10 min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted'
      />

      <button
        type='button'
        aria-label={dict.common.close}
        onClick={onClose}
        className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-muted transition hover:bg-surface-hover'
      >
        <IoClose size={20} />
      </button>
    </div>
  )
}

export default SearchToggle

