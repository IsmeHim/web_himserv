"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "@/lib/github";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060910]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-xl overflow-hidden ring-1 ring-white/15">
                <Image
                  src="/himserv-logo.png"
                  alt="HimServ"
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
              <span className="font-bold text-lg text-white">HimServ</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              {t.footer.product}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/download" className="hover:text-sky-300 transition-colors">
                  {t.nav.download}
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-sky-300 transition-colors">
                  {t.nav.docs}
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-1.5 hover:text-rose-300 transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  <span>{t.nav.donate}</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              {t.footer.resources}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub Releases
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© 2026 HimServ. All rights reserved.</span>
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
