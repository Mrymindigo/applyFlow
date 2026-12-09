/** Both search boxes are controlled: the text lives in SearchContext, not in the input. */
export interface SearchInputProps {
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  className?: string
}

export type SearchToggleProps = SearchInputProps
