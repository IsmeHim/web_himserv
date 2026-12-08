"use client";

import { motion } from "framer-motion";
import { Coffee, Heart, QrCode, Star } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_REPO_URL } from "@/lib/github";

export function DonateClient() {
  const { t } = useLanguage();

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-400/30 text-rose-400 mb-2">
          <Heart className="w-7 h-7 fill-rose-400/30 animate-pulse" />
        </div>
        <span className="block text-xs font-bold uppercase tracking-widest text-rose-400">
          {t.donate.eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {t.donate.title}
        </h1>
        <p className="text-slate-400 leading-relaxed">{t.donate.subtitle}</p>
      </motion.div>

      {/* Two Cards: Global + Thai PromptPay */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Global */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl p-7 bg-[#0e1420] border border-slate-800/90 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-2.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-300 flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white">
              {t.donate.globalTitle}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.donate.globalDesc}
            </p>
          </div>

          <div className="space-y-3">
            <a
              href="https://buymeacoffee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold bg-gradient-to-b from-amber-400 to-orange-500 text-slate-950 shadow-[0_4px_0_#9a3412] active:shadow-none"
            >
              <Coffee className="w-4 h-4" />
              <span>{t.donate.bmacBtn}</span>
            </a>

            <a
              href="https://github.com/sponsors/IsmeHim"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>{t.donate.sponsorBtn}</span>
            </a>
          </div>
        </motion.div>

        {/* Thai PromptPay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="rounded-3xl p-7 bg-[#0e1420] border border-slate-800/90 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-2.5">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-300 flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-white">
              {t.donate.thaiTitle}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.donate.thaiDesc}
            </p>
          </div>

          <div className="rounded-2xl p-6 bg-[#080c14] border border-dashed border-slate-700 flex flex-col items-center justify-center text-center gap-2 min-h-[168px]">
            <QrCode className="w-12 h-12 text-slate-600" />
            <p className="text-xs text-slate-400 max-w-[220px]">
              {t.donate.qrPlaceholder}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Star on GitHub Note */}
      <div className="rounded-2xl p-5 bg-[#0c111b] border border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-sm text-slate-300">{t.donate.starNote}</p>
        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 shrink-0"
        >
          <Star className="w-3.5 h-3.5 fill-amber-300/30" />
          <span>Star IsmeHim/HimServ</span>
        </a>
      </div>
    </main>
  );
}
