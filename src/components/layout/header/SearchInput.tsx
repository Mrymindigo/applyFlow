'use client'

import { IoClose, IoSearchOutline } from 'react-icons/io5'
import { useI18n } from '@/context/LocaleContext'
import type { SearchInputProps } from '@/types/searchBox'

function SearchInput({ value, onValueChange, placeholder, className = '' }: SearchInputProps) {
  const { dict } = useI18n()

  return (
    <div role='search' className={`relative w-full max-w-sm ${className}`}>
      <IoSearchOutline aria-hidden='true' className='pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-lg text-text-muted' />
      <input
        type='search'
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) onValueChange('')
        }}
        placeholder={placeholder}
        aria-label={dict.common.search}
        className='w-full rounded-xl border border-border bg-surface py-2 ps-10 pe-9 text-sm text-text-primary placeholder:text-text-muted outline-none transition duration-200 hover:border-primary-muted focus:border-primary focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden'
      />
      {value && (
        <button
          type='button'
          onClick={() => onValueChange('')}
          aria-label={dict.common.clear}
          className='absolute end-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted hover:bg-black/5'
        >
          <IoClose size={16} />
        </button>
      )}
    </div>
  )
}

export default SearchInput
