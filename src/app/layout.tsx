import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Vazirmatn } from "next/font/google";
import "./globals.css";

import { SearchProvider } from "@/context/SearchContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { LocaleProvider } from "@/context/LocaleContext";
import ProfileGate from "@/components/profile/ProfileGate";
import { dictionaries } from "@/dictionary";
import { localeDir } from "@/dictionary/config";
import { getLocale } from "@/dictionary/server";

import Header from '../components/layout/header/Header'
import Sidebar from '../components/layout/sidebar/Sidebar'


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap'
})

// Inter has no Persian glyphs, so Persian text gets Vazirmatn.
const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const instant = false;
export async function generateMetadata(): Promise<Metadata> {
  const { meta } = dictionaries[await getLocale()];
  return { title: meta.title, description: meta.description };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={localeDir(locale)}
      className={`h-full antialiased`}
    >
      <body className={`${inter.variable} ${jakarta.variable} ${vazir.variable} h-screen overflow-hidden flex w-full`}>
        <LocaleProvider initialLocale={locale}>
          <ProfileGate>
            <SidebarProvider>
              <SearchProvider>
                  <Sidebar />
                  <div className="flex flex-col w-[85%] min-w-0 flex-1">
                    <Header />
                    <main className="flex-1 overflow-y-auto px-4 sm:px-10 pb-10">
                      {children}
                    </main>
                  </div>
              </SearchProvider>
            </SidebarProvider>
          </ProfileGate>
        </LocaleProvider>
      </body>
    </html>
  );
}
