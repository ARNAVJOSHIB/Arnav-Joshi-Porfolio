"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const SOURCE_BADGE: Record<string, string> = {
  "authentic-portrait": "AUTHENTIC PERSONAL PORTRAIT",
  "authentic-capture": "AUTHENTIC LIVE CAPTURE",
  "authentic-brand": "AUTHENTIC REPO BRAND ASSET",
  "art-directed": "SUPPLEMENTARY EDITORIAL CONCEPT",
};

const BLUEPRINTS = {
  aurelian: {
    title: "AURELIAN KERNEL & ARCH-000 IMPLEMENTATION STATUS",
    subtitle: "SRC/KERNEL + SPECIFICATIONS",
    wrap: "space-y-4 border border-[#D8C57C]/25 bg-[#141519] p-4 text-[#ECEAE4]",
    headBorder: "border-[#D8C57C]/20",
    titleText: "text-[#D8C57C]",
    subText: "text-[#ECEAE4]/60",
    card: "border border-white/10 bg-[#1B1D23] px-3 py-2",
    cardTitle: "font-mono text-[10px] font-bold text-[#F3E59A]",
    cardDetail: "mt-1 text-[10px] text-[#ECEAE4]/72",
    badgeDone: "bg-[#D8C57C]/20 text-[#F3E59A]",
    badgePlan: "border border-white/20 text-[#ECEAE4]/70",
    modules: [
      { name: "AurelianKernel", detail: "Lifecycle & Dispatch Metrics", status: "IMPLEMENTED" },
      { name: "LocalCommandBus", detail: "Single-Handler Intent Routing", status: "IMPLEMENTED" },
      { name: "LocalQueryBus", detail: "Read-Only Deterministic Queries", status: "IMPLEMENTED" },
      { name: "LocalEventBus", detail: "Broadcast State Notifications", status: "IMPLEMENTED" },
      { name: "LocalEngineRegistry", detail: "Duplicate Guard & Lifecycle", status: "IMPLEMENTED" },
      { name: "Agency Engine (RFC-002)", detail: "Advisory Pipeline & Agency Score", status: "SPECIFIED" },
    ],
    states: ["Booting", "Configuring", "Registering", "Ready", "Running", "Shutdown"],
  },
  chronicle: {
    title: "CHRONICLE FINANCE · CODEBASE ARCHITECTURE",
    subtitle: "IVORY & NAVY BROADSHEET SYSTEM",
    wrap: "space-y-3 border border-[#111111]/20 bg-[#F8F5EF] p-4 text-[#111111]",
    headBorder: "border-[#111111]/15",
    titleText: "text-[#182230]",
    subText: "text-[#444444]",
    card: "border border-[#111111]/12 bg-[#F2EEE6] px-3 py-2",
    cardTitle: "text-[10px] font-bold uppercase tracking-[0.06em] text-[#182230]",
    cardDetail: "mt-1 text-[10px] leading-snug text-[#444444]",
    badgeDone: "bg-[#182230] text-[#F8F5EF]",
    badgePlan: "border border-[#B69B57] text-[#8B3A3A]",
    modules: [
      { name: "Broadsheet Editorial UI", detail: "Next.js 16 · Playfair Display · UnifrakturMaguntia · #F8F5EF Paper", status: "IMPLEMENTED" },
      { name: "8 TypeScript Simulation Engines", detail: "Compound, DCF, Monte Carlo, GBM, VaR, Frontier, Correlation, Volatility", status: "IMPLEMENTED" },
      { name: "7 Visualization Systems", detail: "Bubble Ledger, Stochastic Path Cloud, D3 Efficient Frontier, VaR Histogram", status: "IMPLEMENTED" },
      { name: "Supabase Auth & RLS Persistence", detail: "Protected Simulation Routes (/auth) & Simulation Ledger", status: "IMPLEMENTED" },
      { name: "Android Companion Client", detail: "Kotlin · Jetpack Compose · Hilt DI · Room DB (android/)", status: "IMPLEMENTED" },
      { name: "FastAPI / Python Backend Spec", detail: "Documented target service layer in SYSTEM_ARCHITECTURE.md", status: "PLANNED SPEC" },
    ],
    states: null,
  },
} as const;

function ArchitectureBlueprint({ type }: { type: "chronicle" | "aurelian" }) {
  const b = BLUEPRINTS[type];
  return (
    <div className={b.wrap}>
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 ${b.headBorder}`}>
        <span className={`text-[10px] font-bold uppercase tracking-[0.16em] ${b.titleText}`}>{b.title}</span>
        <span className={`font-mono text-[9px] uppercase tracking-[0.12em] ${b.subText}`}>{b.subtitle}</span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {b.modules.map((mod) => (
          <div key={mod.name} className={b.card}>
            <div className="flex items-center justify-between gap-2">
              <span className={b.cardTitle}>{mod.name}</span>
              <span
                className={`px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em] ${
                  mod.status === "IMPLEMENTED" ? b.badgeDone : b.badgePlan
                }`}
              >
                {mod.status}
              </span>
            </div>
            <p className={b.cardDetail}>{mod.detail}</p>
          </div>
        ))}
      </div>

      {b.states && (
        <div className="border-t border-white/10 pt-3">
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#D8C57C]">
            KERNEL LIFECYCLE (SDD-001 / RM-001) · DEFERRED: BLACKBOARD, SCHEDULER, UI
          </p>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em]">
            {b.states.map((state, idx) => (
              <span key={state} className="inline-flex items-center gap-1.5">
                <span
                  className={`border px-2 py-0.5 ${
                    state === "Ready" || state === "Shutdown"
                      ? "border-[#D8C57C]/65 text-[#F3E59A]"
                      : "border-white/15 text-[#ECEAE4]/75"
                  }`}
                >
                  {state}
                </span>
                {idx < b.states.length - 1 && <span className="text-[#D8C57C]">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectDossierModal({
  activeProject,
  initialPlateIndex = 0,
  onSelectProject,
  onClose,
}: {
  activeProject: ProjectItem | null;
  initialPlateIndex?: number;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}) {
  const [plateIdx, setPlateIdx] = useState(initialPlateIndex);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeProject, onClose]);

  if (!activeProject) return null;

  const plates = activeProject.galleryPlates;
  const activePlate = plates[plateIdx] ?? plates[0];
  const isAuthenticMedia =
    activePlate.sourceKind === "authentic-capture" || activePlate.sourceKind === "authentic-brand";
  const isWideCapture = Boolean(activePlate.wide) || activePlate.sourceKind === "authentic-brand";

  const actionBtn =
    "inline-flex items-center gap-2 bg-[var(--butter-yellow)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--burgundy-dark)] transition-colors hover:bg-[var(--cream)]";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeProject.title} project dossier`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--black)]/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[var(--butter-yellow)]/25 bg-[var(--burgundy-dark)] text-[var(--butter-yellow)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--butter-yellow)]/15 bg-[var(--burgundy-dark)]/95 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProject(p)}
                className={`cursor-pointer border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  p.id === activeProject.id
                    ? "border-[var(--butter-yellow)] bg-[var(--butter-yellow)] text-[var(--burgundy-dark)]"
                    : "border-[var(--butter-yellow)]/25 text-[var(--cream)]/75 hover:border-[var(--butter-yellow)]/60 hover:text-[var(--butter-yellow)]"
                }`}
              >
                {p.number} · {p.title.split(/[\s,]+/)[0]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--butter-yellow)]/30 text-[var(--butter-yellow)] transition-colors hover:bg-[var(--butter-yellow)] hover:text-[var(--burgundy-dark)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div
              className={`relative overflow-hidden ${isWideCapture ? "aspect-[4/3]" : "aspect-[3/4]"} ${
                isAuthenticMedia ? "bg-[var(--butter-yellow)] p-3 sm:p-4" : "bg-[var(--burgundy)]"
              }`}
            >
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={activePlate.src}
                  alt={activePlate.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className={isAuthenticMedia ? "object-contain object-center" : "object-cover object-center"}
                />
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--butter-yellow)]/15 pb-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
              <span className="text-[var(--cream)]/85">{activePlate.caption}</span>
              <span className="border border-[var(--gold)]/40 px-2 py-0.5 text-[9px] text-[var(--gold)]">
                {SOURCE_BADGE[activePlate.sourceKind]}
              </span>
            </div>

            {plates.length > 1 && (
              <div className="mt-4">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                  PROJECT VISUAL ARCHIVE ({plates.length} PLATES)
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {plates.map((plate, idx) => (
                    <button
                      key={plate.src}
                      type="button"
                      onClick={() => setPlateIdx(idx)}
                      aria-label={`View plate ${idx + 1}: ${plate.caption}`}
                      className={`relative aspect-[4/3] cursor-pointer overflow-hidden border transition-all ${
                        idx === plateIdx
                          ? "border-[var(--butter-yellow)] ring-1 ring-[var(--butter-yellow)]"
                          : "border-[var(--butter-yellow)]/20 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={plate.src} alt={plate.alt} fill sizes="110px" className="object-cover object-center" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                <span>
                  PROJECT {activeProject.number} · {activeProject.statusNote}
                </span>
                <span>{activeProject.categoryMeta}</span>
              </div>

              <h3 className="mt-3 font-display text-4xl uppercase leading-[0.92] tracking-[0.01em] text-[var(--butter-yellow)] sm:text-5xl">
                {activeProject.title}
              </h3>
              <p className="mt-2 font-serif text-xl italic text-[var(--cream)]/90">{activeProject.subtitle}</p>
              <p className="mt-4 text-[13px] leading-relaxed text-[var(--cream)]/88">
                {activeProject.extendedSummary}
              </p>

              {activeProject.diagramType && (
                <div className="mt-5">
                  <ArchitectureBlueprint type={activeProject.diagramType} />
                </div>
              )}

              <div className="mt-6 border-t border-[var(--butter-yellow)]/15 pt-5">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                  DISCIPLINES &amp; COMPONENTS EXPLORED
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-[11px] uppercase tracking-[0.06em] text-[var(--cream)]/85"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[var(--butter-yellow)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--butter-yellow)]/15 pt-5">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                  STACK &amp; METHODOLOGY
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--butter-yellow)]/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--butter-yellow)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {activeProject.architectureNote && (
                  <p className="mt-3 text-[11px] leading-relaxed text-[var(--cream)]/70">
                    {activeProject.architectureNote}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--butter-yellow)]/15 pt-5">
              {activeProject.liveUrl && (
                <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer" className={actionBtn}>
                  <span>VISIT LIVE PLATFORM</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {activeProject.githubUrl && (
                <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer" className={actionBtn}>
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>INSPECT REPOSITORY</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[var(--butter-yellow)]/30 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--butter-yellow)] transition-colors hover:border-[var(--butter-yellow)]"
              >
                RETURN TO GALLERY
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
