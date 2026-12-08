"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Database,
  ExternalLink,
  FolderCog,
  FolderOpen,
  Globe,
  Mail,
  Play,
  RefreshCw,
  Server,
  Square,
  Terminal,
} from "lucide-react";

interface MockService {
  id: "apache" | "mysql" | "mailpit";
  name: string;
  subtitle: string;
  ports: number[];
  pid: number;
  running: boolean;
  iconBg: string;
}

export function HeroMockup({ hint }: { hint: string }) {
  const [services, setServices] = useState<MockService[]>([
    {
      id: "apache",
      name: "Apache",
      subtitle: "HTTP Web Server + PHP 8",
      ports: [80],
      pid: 14820,
      running: true,
      iconBg: "bg-sky-500/15 border-sky-400/30 text-sky-300",
    },
    {
      id: "mysql",
      name: "MySQL",
      subtitle: "Relational Database Engine",
      ports: [3306],
      pid: 15204,
      running: true,
      iconBg: "bg-amber-500/15 border-amber-400/30 text-amber-300",
    },
    {
      id: "mailpit",
      name: "Mailpit",
      subtitle: "Local SMTP Catcher & Inbox",
      ports: [1025, 8025],
      pid: 15392,
      running: true,
      iconBg: "bg-fuchsia-500/15 border-fuchsia-400/30 text-fuchsia-300",
    },
  ]);

  const [lastLog, setLastLog] = useState(
    "[HimServ] All services running smoothly — Root Path: C:\\HimServ"
  );

  const anyRunning = services.some((s) => s.running);

  const toggleAll = () => {
    const nextState = !anyRunning;
    setServices((prev) =>
      prev.map((s) => ({
        ...s,
        running: nextState,
        pid: nextState ? Math.floor(12000 + Math.random() * 8000) : s.pid,
      }))
    );
    setLastLog(
      nextState
        ? "[HimServ] Started Apache (:80), MySQL (:3306), and Mailpit (:1025/:8025)"
        : "[MySQL] Graceful shutdown via mysqladmin — all services stopped"
    );
  };

  const toggleOne = (id: MockService["id"]) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextRunning = !s.running;
        const nextPid = Math.floor(12000 + Math.random() * 8000);
        setLastLog(
          nextRunning
            ? `[${s.name}] Started successfully (PID: ${nextPid})`
            : `[${s.name}] Stopped cleanly`
        );
        return { ...s, running: nextRunning, pid: nextPid };
      })
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative"
    >
      {/* Ambient blue + orange glow matching HimServ logo */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/20 via-indigo-500/10 to-orange-500/20 blur-2xl" />

      {/* App Window Frame */}
      <div className="relative rounded-2xl border border-slate-700/80 bg-[#0d1117] shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Window Titlebar */}
        <div className="px-4 py-2.5 bg-[#0b0f17] border-b border-slate-800/90 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-4 h-4 rounded overflow-hidden">
              <Image
                src="/himserv-logo.png"
                alt="HimServ"
                fill
                className="object-cover"
                sizes="16px"
              />
            </div>
            <span className="text-xs font-medium text-slate-300">HimServ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          </div>
        </div>

        {/* App Header */}
        <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111620]/90 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden ring-1 ring-white/15 shrink-0">
              <Image
                src="/himserv-logo.png"
                alt="HimServ"
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-white">HimServ</span>
                <span className="px-1.5 py-0.2 text-[9px] font-semibold rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                  Portable
                </span>
              </div>
              <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 bg-slate-800/70 border border-slate-700/60 rounded-md px-1.5 py-0.5">
                <FolderCog className="w-2.5 h-2.5 text-sky-400" />
                <span>C:\HimServ</span>
              </div>
            </div>
          </div>

          <button
            onClick={toggleAll}
            className={`btn-tactile flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              anyRunning
                ? "bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-[0_3px_0_#9f1239]"
                : "bg-gradient-to-b from-emerald-400 to-emerald-600 text-slate-950 shadow-[0_3px_0_#065f46]"
            }`}
          >
            {anyRunning ? (
              <Square className="w-3 h-3 fill-current" />
            ) : (
              <Play className="w-3 h-3 fill-current" />
            )}
            <span>{anyRunning ? "Stop All" : "Start All"}</span>
          </button>
        </div>

        {/* Services List */}
        <div className="p-3.5 space-y-2">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`rounded-xl px-3 py-2 border transition-all flex items-center justify-between gap-2 ${
                svc.running
                  ? "bg-[#141c28] border-emerald-500/30"
                  : "bg-[#121722] border-slate-800/90"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  {svc.running && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                      svc.running
                        ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                        : "bg-slate-600"
                    }`}
                  />
                </span>

                <div
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${svc.iconBg}`}
                >
                  {svc.id === "apache" && <Server className="w-3.5 h-3.5" />}
                  {svc.id === "mysql" && <Database className="w-3.5 h-3.5" />}
                  {svc.id === "mailpit" && <Mail className="w-3.5 h-3.5" />}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold text-slate-100">
                      {svc.name}
                    </span>
                    {svc.ports.map((p) => (
                      <span
                        key={p}
                        className="px-1 py-0.2 text-[9px] font-mono rounded bg-slate-800 text-slate-300 border border-slate-700/70"
                      >
                        :{p}
                      </span>
                    ))}
                    {svc.running && (
                      <span className="px-1 py-0.2 text-[9px] font-mono rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        PID {svc.pid}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">
                    {svc.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] bg-slate-800/90 border border-slate-700/80 text-slate-300">
                  {svc.id === "apache" ? (
                    <>
                      <RefreshCw className="w-2.5 h-2.5" /> Reload
                    </>
                  ) : svc.id === "mysql" ? (
                    <>
                      <ExternalLink className="w-2.5 h-2.5" /> Admin
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-2.5 h-2.5" /> 8025
                    </>
                  )}
                </span>

                <button
                  onClick={() => toggleOne(svc.id)}
                  aria-label={`Toggle ${svc.name}`}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                    svc.running
                      ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                      : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transform transition-transform duration-200 ${
                      svc.running ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Dock */}
        <div className="px-3.5 py-2 border-t border-slate-800/80 bg-[#111620]/95 grid grid-cols-6 gap-1.5">
          {[
            { icon: Globe, label: "Web", color: "text-sky-400" },
            { icon: Database, label: "Database", color: "text-amber-400" },
            { icon: Mail, label: "Mailpit", color: "text-fuchsia-400" },
            { icon: Terminal, label: "Terminal", color: "text-indigo-400" },
            { icon: FolderOpen, label: "Root", color: "text-teal-400" },
          ].map((btn) => (
            <div
              key={btn.label}
              className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-slate-800/70 border border-slate-700/70 text-[9px] text-slate-300"
            >
              <btn.icon className={`w-3.5 h-3.5 ${btn.color}`} />
              <span>{btn.label}</span>
            </div>
          ))}
          <button
            onClick={toggleAll}
            className={`btn-tactile flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl border text-[9px] font-semibold cursor-pointer ${
              anyRunning
                ? "bg-rose-500/15 border-rose-500/35 text-rose-200"
                : "bg-emerald-500/15 border-emerald-500/35 text-emerald-200"
            }`}
          >
            {anyRunning ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{anyRunning ? "Stop" : "Start"}</span>
          </button>
        </div>

        {/* Console Bar */}
        <div className="px-3.5 py-1.5 bg-[#090d13] border-t border-slate-800 flex items-center gap-2 text-[10px] font-mono text-slate-400 truncate">
          <span className="text-emerald-400 font-semibold shrink-0">Console</span>
          <span className="truncate">{lastLog}</span>
        </div>
      </div>

      {/* Interactive Hint Caption */}
      <p className="mt-3 text-center text-xs text-slate-400">{hint}</p>
    </motion.div>
  );
}
