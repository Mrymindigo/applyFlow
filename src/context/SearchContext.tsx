"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

/** The page that shows search results. */
export const SEARCH_PATH = "/applications";

interface SearchContextValue {
    query: string;
    setQuery: (query: string) => void;
}

const SearchContext = createContext<SearchContextValue | null>(null);

/**
 * The text in the header search box, shared with the page that shows the results.
 * Typing on any other page takes you to the applications page, where the results are.
 */
export function SearchProvider({ children }: { children: ReactNode }) {
    const [query, setQueryState] = useState("");
    const pathname = usePathname();
    const router = useRouter();

    const setQuery = useCallback(
        (next: string) => {
            setQueryState(next);
            if (next.trim() && pathname !== SEARCH_PATH) router.push(SEARCH_PATH);
        },
        [pathname, router]
    );

    // Leaving the results page clears the box, so an old search never follows you around.
    useEffect(() => {
        if (pathname !== SEARCH_PATH) setQueryState("");
    }, [pathname]);

    const value = useMemo(() => ({ query, setQuery }), [query, setQuery]);
    return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
    const ctx = useContext(SearchContext);
    if (!ctx) throw new Error("useSearch must be used inside <SearchProvider>");
    return ctx;
}
