import { cookies } from "next/headers";
import { dictionaries } from "@/dictionary";
import { LOCALE_COOKIE, resolveLocale } from "@/dictionary/config";

/** Server-only: the visitor's language, read from the cookie set by the language switcher. */
export async function getLocale() {
    const store = await cookies();
    return resolveLocale(store.get(LOCALE_COOKIE)?.value);
}

export async function getDictionary() {
    return dictionaries[await getLocale()];
}
