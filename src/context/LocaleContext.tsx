"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { dictionaries, type Dictionary } from "@/dictionary";
import { LOCALE_COOKIE, localeDir, type Direction } from "@/dictionary/config";
import { Locale } from "@/types/enums/Locale";

interface LocaleContextValue {
    locale: Locale;
    dir: Direction;
    dict: Dictionary;
    setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const ONE_YEAR = 60 * 60 * 24 * 365;

export function LocaleProvider({
    initialLocale,
    children,
}: {
    /** Read from the cookie on the server, so the first paint already has the right language. */
    initialLocale: Locale;
    children: ReactNode;
}) {
    const [locale, setLocaleState] = useState<Locale>(initialLocale);

    const setLocale = useCallback((next: Locale) => {
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
        setLocaleState(next);
    }, []);

    // Keep <html lang dir> in sync when the user switches language.
    useEffect(() => {
        document.documentElement.lang = locale;
        document.documentElement.dir = localeDir(locale);
    }, [locale]);

    const value = useMemo<LocaleContextValue>(
        () => ({
            locale,
            dir: localeDir(locale),
            dict: dictionaries[locale],
            setLocale,
        }),
        [locale, setLocale]
    );

    return (
        <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
    );
}

export function useI18n() {
    const ctx = useContext(LocaleContext);
    if (!ctx) throw new Error("useI18n must be used inside <LocaleProvider>");
    return ctx;
}
