
import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { Inter, Plus_Jakarta_Sans, Vazirmatn } from "next/font/google";

import { ApplicationsProvider, SidebarProvider } from "@/context/ApplicationsContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { dictionaries } from "@/dictionary";
import { LOCALE_COOKIE, localeDir, resolveLocale } from "@/dictionary/config";

import Header from "../components/layout/header/Header";
import Sidebar from "../components/layout/sidebar/Sidebar";

// Allow blocking access to runtime data during rendering.
export const instant = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

async function getLocale() {
  const store = await cookies();
  return resolveLocale(store.get(LOCALE_COOKIE)?.value);
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaries[await getLocale()];
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={localeDir(locale)}
      className="h-full antialiased"
    >
      <body
        className={`${inter.variable} ${jakarta.variable} ${vazir.variable} min-h-screen w-full min-w-0 flex`}
      >
        <LocaleProvider initialLocale={locale}>
          <ApplicationsProvider>
            <SidebarProvider>
              <Sidebar />
              <div className="flex flex-1 min-w-0 min-h-0 flex-col">
                <Header />

                <main className="flex-1 min-h-0 min-w-0 px-4 sm:px-10 pb-10">
                  {children}
                </main>
              </div>
            </SidebarProvider>
          </ApplicationsProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
