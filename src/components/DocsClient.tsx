"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  HelpCircle,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

function CopyCodeBlock({
  code,
  copyLabel,
  copiedLabel,
}: {
  code: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative rounded-xl bg-[#070a11] border border-slate-800 overflow-hidden">
      <div className="px-3.5 py-2 border-b border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span className="font-mono">snippet</span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-sky-300 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-sm font-mono text-sky-200 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function DocsClient() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(t.docs.sections[0].id);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 pb-8 border-b border-slate-800/80"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
          {t.docs.eyebrow}
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
          {t.docs.title}
        </h1>
        <p className="mt-2 text-slate-400 max-w-2xl">{t.docs.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sticky Sidebar */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-24 rounded-2xl p-3 bg-[#0c111b] border border-slate-800/80 space-y-1">
            {t.docs.sections.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveId(sec.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sky-500/15 text-sky-300 border border-sky-400/25"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
                  }`}
                >
                  <span className="truncate">{sec.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                </a>
              );
            })}
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-9 space-y-8">
          {t.docs.sections.map((sec) => (
            <motion.section
              key={sec.id}
              id={sec.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="scroll-mt-24 rounded-2xl p-6 sm:p-7 bg-[#0e1420] border border-slate-800/90 space-y-4"
            >
              <div className="flex items-center gap-2.5">
                {sec.id === "faq" ? (
                  <HelpCircle className="w-5 h-5 text-orange-400" />
                ) : (
                  <BookOpen className="w-5 h-5 text-sky-400" />
                )}
                <h2 className="text-xl font-bold text-white">{sec.title}</h2>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {sec.intro}
              </p>

              {"steps" in sec && sec.steps && (
                <ul className="space-y-2.5 pt-1">
                  {sec.steps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <span className="w-5 h-5 rounded-md bg-slate-800 border border-slate-700 text-sky-300 font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              )}

              {"code" in sec && sec.code && (
                <div className="pt-2">
                  <CopyCodeBlock
                    code={sec.code}
                    copyLabel={t.docs.copy}
                    copiedLabel={t.docs.copied}
                  />
                </div>
              )}

              {"faqs" in sec && sec.faqs && (
                <div className="space-y-3 pt-1">
                  {sec.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-4 bg-[#090d16] border border-slate-800/90 space-y-1.5"
                    >
                      <h3 className="text-sm font-semibold text-sky-200">
                        {faq.q}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>
      </div>
    </main>
  );
}
