import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  // [SEO] — Doplň své jméno, roli a krátký popis pro vyhledávače
  title: "[Tvoje Jméno] — UX Designer",
  description:
    "[Doplň 1–2 věty popisující tvoji specializaci a přístup k designu — zobrazuje se v Google výsledcích]",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs">
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-canvas text-white antialiased`}
      >
        {/* Ambientní glow vrstvy pozadí */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-48 -right-48 h-[500px] w-[500px] rounded-full bg-primary-glow/10 blur-[120px]" />
          <div className="absolute top-1/3 -left-48 h-[400px] w-[400px] rounded-full bg-primary-glow/[0.07] blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 h-[320px] w-[320px] rounded-full bg-primary-glow/[0.06] blur-[80px]" />
        </div>

        <Navigation />

        {/* Hlavní obsah stránky — children = obsah konkrétní route */}
        <main className="relative flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
