import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-thai",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://himserv.vercel.app"),
  title: "HimServ — Fast, Lightweight & Portable Local Web Dev for Windows",
  description:
    "Modern Laragon-inspired local web development control panel for Windows built with Rust & Tauri v2. Includes Apache, PHP 8, MySQL, phpMyAdmin, and Mailpit.",
  keywords: [
    "HimServ",
    "Laragon alternative",
    "portable apache php mysql windows",
    "local web development windows",
    "mailpit",
    "tauri",
    "rust",
  ],
  openGraph: {
    title: "HimServ — Portable Local Web Development Control Panel",
    description:
      "Fast, lightweight, 100% portable Apache + PHP 8 + MySQL + phpMyAdmin + Mailpit environment for Windows.",
    type: "website",
    images: ["/himserv-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${notoThai.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="min-h-screen flex flex-col bg-[#080c14] text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200"
        style={{
          fontFamily: "var(--font-inter), var(--font-thai), system-ui, sans-serif",
        }}
      >
        <LanguageProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
