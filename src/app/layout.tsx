import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { ApplicationsProvider, SidebarProvider } from "@/context/ApplicationsContext";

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

export const metadata: Metadata = {
  title: "ApplyFlow | Job Application Tracker",
  description:
    "Organize your job applications and manage your career journey with ApplyFlow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${inter.variable} ${jakarta.variable} h-screen overflow-hidden flex w-full`}>
        <ApplicationsProvider>
          {/* Sidebar و Header هر دو باید داخل SidebarProvider باشند */}
          <SidebarProvider>
            <Sidebar />
            <div className="flex flex-col w-[85%] min-w-0 flex-1">
              <Header />
              <main className="flex-1 overflow-y-auto px-4 sm:px-10 pb-10">
                {children}
              </main>
            </div>
          </SidebarProvider>
        </ApplicationsProvider>

      </body>
    </html>
  );
}
