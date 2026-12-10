
"use client";

import { useState, useRef, useEffect } from "react";
import { MdKeyboardArrowDown, MdCheck } from "react-icons/md";

import {type SortKey} from "@/utils/applicationList";

const SORT_KEYS: SortKey[] = ["newest", "oldest", "company"];

type SortDropdownProps = {
  sort: SortKey;
  setSort: (value: SortKey) => void;
  a: {
    sort: Record<SortKey, string>;
  };
};

export default function SortDropdown({ sort, setSort, a }: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative flex items-center gap-2 text-xs text-text-secondary"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex min-w-36 items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary shadow-sm transition-all duration-200 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
      >
        {a.sort[sort]}

        <MdKeyboardArrowDown
          className={`text-lg text-primary transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          className="
            absolute right-0 top-full z-50 mt-2
            min-w-full overflow-hidden rounded-xl
            border border-border bg-surface p-1.5
            shadow-xl shadow-black/10
            animate-in fade-in slide-in-from-top-1 duration-150
          "
        >
          {SORT_KEYS.map((k) => {
            const isSelected = sort === k;

            return (
              <li key={k}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSort(k);
                    setIsOpen(false);
                  }}
                  className={`
                    flex w-full items-center justify-between
                    gap-4 rounded-lg px-3 py-2.5
                    text-sm transition-colors duration-150
                    ${
                      isSelected
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-text-primary hover:bg-primary-light"
                    }
                  `}
                >
                  {a.sort[k]}

                  {isSelected && (
                    <MdCheck className="shrink-0 text-primary" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
