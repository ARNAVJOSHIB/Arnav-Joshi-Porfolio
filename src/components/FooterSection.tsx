"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/portfolio";
import { BrandMonogram, EditorialButton } from "@/components/ui";

export function FooterSection() {
  return (
    <footer id="footer" className="bg-[var(--burgundy)]">
      <div className="bg-[var(--butter-yellow)] p-4 sm:p-8 md:p-12">
        <div className="bg-[var(--burgundy)] px-6 py-14 text-[var(--butter-yellow)] sm:px-10 md:px-14 md:py-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="font-display text-[clamp(2.9rem,6vw,4.9rem)] uppercase leading-[0.9] tracking-[0.01em] text-[var(--butter-yellow)]">
              LET&apos;S BRING
              <br />
              IDEAS TO LIFE.
            </h2>

            <div className="mt-6">
              <EditorialButton href="#contact">CONTACT ME</EditorialButton>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[var(--butter-yellow)]/15 pt-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">SITEMAP</h3>
              <ul className="mt-4 space-y-2.5">
                {SITE.footerSitemap.map((item) => (
                  <li key={item.href + item.label}>
                    <a
                      href={item.href}
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--butter-yellow)] transition-colors hover:text-[var(--cream)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:text-center">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">DISCIPLINES</h3>
              <ul className="mt-4 space-y-2.5">
                {SITE.footerDisciplines.map((disc) => (
                  <li key={disc} className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--butter-yellow)]/90">
                    {disc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:text-right">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">CONNECT</h3>
              <ul className="mt-4 space-y-2.5 text-xs font-semibold uppercase tracking-[0.14em]">
                {SITE.footerConnect.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 text-[var(--butter-yellow)] hover:text-[var(--cream)]"
                    >
                      <span>{item.label}</span>
                      {item.external && item.label !== "LINKEDIN" && <ArrowUpRight className="h-3 w-3" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--butter-yellow)]/15 pt-6 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--cream)]/70">
            <p>© {SITE.copyrightYear} ARNAV JOSHI. ALL RIGHTS RESERVED.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--butter-yellow)] transition-colors hover:text-[var(--cream)]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div
        aria-label="Core disciplines ticker"
        className="marquee-wrapper overflow-hidden border-t border-[var(--butter-yellow)]/10 bg-[var(--burgundy-dark)] py-3"
      >
        <div className="animate-editorial-marquee flex w-max items-center">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} aria-hidden={dupIdx === 1} className="flex shrink-0 items-center">
              {SITE.marqueeKeywords.map((word) => (
                <div key={`${dupIdx}-${word}`} className="flex items-center">
                  <span className="font-display text-3xl uppercase tracking-[0.04em] text-[var(--butter-yellow)]/22 sm:text-5xl">
                    {word}
                  </span>
                  <BrandMonogram className="mx-5 h-5 w-7 text-[var(--butter-yellow)]/20 sm:mx-8 sm:h-6 sm:w-9" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
