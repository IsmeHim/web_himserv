"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Globe, Heart, Menu, X } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_REPO_URL } from "@/lib/github";

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/download", label: t.nav.download },
    { href: "/docs", label: t.nav.docs },
    { href: "/donate", label: t.nav.donate, isHeart: true },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#080c14]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden ring-1 ring-white/15 shadow-lg shadow-sky-500/15 group-hover:scale-105 transition-transform">
            <Image
              src="/himserv-logo.png"
              alt="HimServ Logo"
              fill
              className="object-cover"
              sizes="36px"
              priority
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-sky-100 to-amber-200 bg-clip-text text-transparent">
              HimServ
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/25">
              Portable
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-1.5 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                  active
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-slate-800/90 border border-slate-700/80 -z-10"
                  />
                )}
                {item.isHeart && (
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/30" />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher EN / TH */}
          <button
            onClick={toggleLocale}
            aria-label="Switch Language"
            className="btn-tactile flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-400/40 text-slate-200 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>{locale === "en" ? "EN" : "ไทย"}</span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">{locale === "en" ? "TH" : "EN"}</span>
          </button>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            className="btn-tactile hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-slate-300 hover:text-white"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          <Link
            href="/download"
            className="btn-tactile hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-slate-950 shadow-[0_3px_0_#065f46,0_6px_18px_rgba(16,185,129,0.28)] active:shadow-none"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.nav.getApp}</span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-800/80 bg-[#0b101b] overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ${
                      active
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
                    }`}
                  >
                    {item.isHeart && <Heart className="w-4 h-4 text-rose-400" />}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/download"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold bg-gradient-to-b from-emerald-400 to-emerald-600 text-slate-950"
              >
                <Download className="w-4 h-4" />
                <span>{t.nav.getApp}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
