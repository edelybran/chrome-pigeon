import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import { NavTabs } from "@/components/NavTabs";
import { FooterCredit } from "@/components/FooterCredit";

export const metadata: Metadata = {
  title: "Chrome Pigeon",
  description: "Film photography by Eden: Chicago streets, creatures, and the city in passing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
        <div className="flex min-h-screen flex-col md:flex-row">
          {/* SIDE NAV */}
          <aside className="flex w-full flex-col items-center border-b border-zinc-200 bg-zinc-50 px-4 py-4 md:fixed md:left-0 md:top-0 md:h-screen md:w-55 md:items-stretch md:border-b-0 md:border-r md:py-5">
            {/* Logo / header */}
            <div className="mb-4 max-w-[180px] md:mb-12 md:max-w-none">
              <Image
                src="/chromePigeon.svg"
                alt="Chrome Pigeon"
                width={1200}
                height={360}
                priority
                className="h-auto w-full"
              />
            </div>

            {/* Nav */}
            <NavTabs />

            {/* Footer credit (optional but very clean here) */}
            <div className="mt-6 hidden text-xs tracking-[0.2em] text-zinc-500 md:absolute md:bottom-8 md:left-8 md:right-8 md:mt-0 md:block">
              <FooterCredit />
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="flex w-full flex-1 flex-col px-4 py-4 md:ml-55">
            {children}

            {/* Footer credit (mobile only, after page content) */}
            <div className="mt-auto pt-10 block text-xs tracking-[0.2em] text-zinc-500 md:hidden">
              <FooterCredit />
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}