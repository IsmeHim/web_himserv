"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  FolderSync,
  Heart,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { GitHubIcon } from "@/components/GitHubIcon";
import { HeroMockup } from "@/components/HeroMockup";
import {
  formatBytes,
  GITHUB_REPO_URL,
  type ReleaseInfo,
} from "@/lib/github";

const STACK_ICONS = [Server, Code2, Database, Sparkles, Mail];
const STACK_COLORS = [
  "from-sky-500/20 to-sky-500/5 border-sky-500/30 text-sky-300",
  "from-indigo-500/20 to-indigo-500/5 border-indigo-500/30 text-indigo-300",
  "from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-300",
  "from-orange-500/20 to-orange-500/5 border-orange-500/30 text-orange-300",
  "from-fuchsia-500/20 to-fuchsia-500/5 border-fuchsia-500/30 text-fuchsia-300",
];

const FEATURE_ICONS = [FolderSync, Zap, ShieldCheck, Cpu, Terminal, Sparkles];

export function HomeClient({ latest }: { latest: ReleaseInfo }) {
  const { t } = useLanguage();
  const downloadHref = latest.primaryAsset?.downloadUrl ?? latest.htmlUrl;
  const sizeLabel = latest.primaryAsset
    ? formatBytes(latest.primaryAsset.size)
    : "Portable ZIP";

  return (
    <main className="relative overflow-hidden">
      {/* Ambient Hero Background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-24 right-1/5 w-96 h-96 rounded-full bg-orange-500/12 blur-3xl animate-float-slow" />

      {/* HERO SECTION */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-sky-300 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              {t.hero.titleLine1}
              <span className="block mt-1.5 bg-gradient-to-r from-sky-400 via-cyan-200 to-orange-400 bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={downloadHref}
                download={latest.primaryAsset?.name ?? "HimServ-Portable-Win64.zip"}
                className="btn-tactile inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-slate-950 shadow-[0_4px_0_#065f46,0_12px_30px_rgba(16,185,129,0.3)] active:shadow-none"
              >
                <Download className="w-4 h-4" />
                <span>
                  {t.hero.downloadBtn} ({latest.tagName})
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono rounded-md bg-slate-950/15">
                  {sizeLabel}
                </span>
              </a>

              <Link
                href="/docs"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700/90 hover:border-sky-400/50 text-slate-100 shadow-[0_4px_0_#050810] active:shadow-none"
              >
                <BookOpen className="w-4 h-4 text-sky-400" />
                <span>{t.hero.docsBtn}</span>
              </Link>

              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>{t.hero.githubBtn}</span>
              </a>
            </div>

            <p className="text-xs text-slate-500">{t.hero.meta}</p>
          </motion.div>

          {/* Right Interactive Preview */}
          <div className="lg:col-span-6">
            <HeroMockup hint={t.hero.tryHint} />
          </div>
        </div>
      </section>

      {/* 5-IN-1 STACK SECTION */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-slate-800/70">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            {t.stack.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
            {t.stack.title}
          </h2>
          <p className="mt-3 text-slate-400">{t.stack.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {t.stack.items.map((item, idx) => {
            const Icon = STACK_ICONS[idx] ?? Server;
            const style = STACK_COLORS[idx] ?? STACK_COLORS[0];
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl p-5 bg-[#0e1420] border border-slate-800/90 hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-4 ${style}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-base text-white">{item.name}</h3>
                  </div>
                  <span className="inline-block mb-3 px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/70">
                    {item.port}
                  </span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FEATURES BENTO GRID */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 border-t border-slate-800/70">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
            {t.features.title}
          </h2>
          <p className="mt-3 text-slate-400">{t.features.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.features.items.map((feat, idx) => {
            const Icon = FEATURE_ICONS[idx] ?? Sparkles;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl p-6 bg-gradient-to-b from-[#111827]/90 to-[#0c111b] border border-slate-800/90 hover:border-sky-500/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-sky-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-slate-700/80 bg-gradient-to-br from-[#10192b] via-[#0d1320] to-[#191314] text-center"
        >
          <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-sky-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-orange-500/15 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.cta.title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {t.cta.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/download"
                className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-gradient-to-b from-emerald-400 to-emerald-600 text-slate-950 shadow-[0_4px_0_#065f46] active:shadow-none"
              >
                <Download className="w-4 h-4" />
                <span>{t.cta.downloadBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/donate"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold bg-slate-900/90 hover:bg-slate-800 border border-rose-500/35 text-rose-200 shadow-[0_4px_0_#1a0b12] active:shadow-none"
              >
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400/30" />
                <span>{t.cta.donateBtn}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
