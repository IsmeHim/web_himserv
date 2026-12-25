"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  HardDrive,
  History,
  Package,
  RefreshCw,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatBytes, type ReleaseInfo } from "@/lib/github";

export function DownloadClient({ releases }: { releases: ReleaseInfo[] }) {
  const { t, locale } = useLanguage();
  const latest = releases[0];
  const primaryHref = latest.primaryAsset?.downloadUrl ?? latest.htmlUrl;
  const updaterHref = latest.updaterAsset?.downloadUrl ?? latest.htmlUrl;

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === "th" ? "th-TH" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          {t.download.eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {t.download.title}
        </h1>
        <p className="text-slate-400">{t.download.subtitle}</p>
      </motion.div>

      {/* Latest Release Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#11192a] via-[#0e1420] to-[#141219] border border-emerald-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                {t.download.latestTag}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-mono rounded-full bg-slate-800 text-sky-300 border border-slate-700">
                {latest.tagName}
              </span>
              <span className="text-xs text-slate-400">
                {formatDate(latest.publishedAt)}
              </span>
              {latest.totalDownloads > 0 && (
                <span className="text-xs text-slate-400">
                  · {latest.totalDownloads.toLocaleString()}{" "}
                  {t.download.downloadsCount}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {latest.name}
            </h2>

            <p className="text-sm text-slate-400 max-w-xl">
              {latest.primaryAsset?.name ??
                `HimServ-${latest.tagName}-Portable-Win64.zip`}{" "}
              ·{" "}
              <span className="font-mono text-slate-300">
                {formatBytes(latest.primaryAsset?.size ?? 0)}
              </span>
            </p>
            <p className="text-xs text-emerald-300/80">
              {t.download.newUsersHint}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={primaryHref}
              download={latest.primaryAsset?.name ?? "HimServ-Portable-Win64.zip"}
              className="btn-tactile inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-300 hover:to-emerald-500 text-slate-950 shadow-[0_4px_0_#065f46,0_12px_28px_rgba(16,185,129,0.28)] active:shadow-none"
            >
              <Download className="w-4 h-4" />
              <span>{t.download.downloadZip}</span>
            </a>

            <a
              href={latest.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{t.download.viewGithub}</span>
            </a>
          </div>
        </div>

        {/* Lightweight App-Only Updater Bar for Existing Users */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-sky-300">
              <RefreshCw className="w-4 h-4" />
              <span>{t.download.updaterTitle}</span>
              {latest.updaterAsset && (
                <span className="px-1.5 py-0.2 text-[11px] font-mono rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-200">
                  {formatBytes(latest.updaterAsset.size)}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.download.updaterHint}
            </p>
          </div>

          <a
            href={updaterHref}
            download={latest.updaterAsset ? latest.updaterAsset.name : undefined}
            target={latest.updaterAsset ? undefined : "_blank"}
            rel={latest.updaterAsset ? undefined : "noopener noreferrer"}
            className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.download.updaterBtn}</span>
          </a>
        </div>
      </motion.div>

      {/* Setup Steps & System Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6 bg-[#0e1420] border border-slate-800/90 space-y-4">
          <div className="flex items-center gap-2.5">
            <Package className="w-5 h-5 text-sky-400" />
            <h3 className="font-bold text-base text-white">
              {t.download.quickStepsTitle}
            </h3>
          </div>
          <ol className="space-y-3">
            {t.download.quickSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="w-6 h-6 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl p-6 bg-[#0e1420] border border-slate-800/90 space-y-4">
          <div className="flex items-center gap-2.5">
            <HardDrive className="w-5 h-5 text-orange-400" />
            <h3 className="font-bold text-base text-white">
              {t.download.requirementsTitle}
            </h3>
          </div>
          <ul className="space-y-3">
            {t.download.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Release History */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-indigo-400" />
          <h3 className="text-lg font-bold text-white">
            {t.download.historyTitle}
          </h3>
        </div>

        <div className="space-y-3">
          {releases.map((rel) => (
            <div
              key={rel.tagName}
              className="rounded-2xl p-5 bg-[#0c111b] border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-sky-300">
                    {rel.tagName}
                  </span>
                  <span className="text-xs text-slate-500">
                    {formatDate(rel.publishedAt)}
                  </span>
                </div>
                <p className="text-sm text-slate-300 line-clamp-2">
                  {rel.body || t.download.noNotes}
                </p>
              </div>

              <a
                href={rel.primaryAsset?.downloadUrl ?? rel.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{rel.tagName}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
