import Image from "next/image";
import {
  BarChart3,
  Compass,
  Cpu,
  Film,
  Layers,
  PenTool,
  Search,
  TrendingUp,
} from "lucide-react";
import { ABOUT, IMAGES } from "@/data/portfolio";
import { EditorialButton } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const CAPABILITIES = [
  { label: "Business Strategy", Icon: Compass },
  { label: "Financial Modelling", Icon: TrendingUp },
  { label: "Product Development", Icon: Layers },
  { label: "Market Research", Icon: Search },
  { label: "Data Analysis", Icon: BarChart3 },
  { label: "Digital Design", Icon: PenTool },
  { label: "Creative Production", Icon: Film },
  { label: "Problem Solving", Icon: Cpu },
];

const STRIP_LABELS = [
  { label: "STRATEGY", Icon: Compass },
  { label: "FINANCE", Icon: TrendingUp },
  { label: "TECHNOLOGY", Icon: Cpu },
  { label: "ANALYTICS", Icon: BarChart3 },
  { label: "PRODUCT", Icon: Layers },
  { label: "CREATIVE", Icon: Film },
  { label: "SYSTEMS", Icon: Search },
];

function AboutBlock({
  number,
  title,
  paragraphs,
  spacing = "space-y-2.5",
}: {
  number: string;
  title: string;
  paragraphs: readonly string[];
  spacing?: string;
}) {
  return (
    <>
      <span className="block font-mono text-[10px] font-bold tracking-[0.2em] text-[var(--muted-burgundy)]">
        {number}
      </span>
      <h3 className="mt-2 font-display text-2xl uppercase tracking-[0.03em] text-[var(--burgundy)]">
        {title}
      </h3>
      <div
        className={`mt-3 ${spacing} text-[12px] leading-relaxed uppercase tracking-[0.04em] text-[var(--burgundy-dark)]/85`}
      >
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </>
  );
}

export function AboutSection() {
  const { whoIAm, myJourney, myApproach, whatIDo } = ABOUT.blocks;

  return (
    <section
      id="about"
      className="on-yellow scroll-mt-16 bg-[var(--butter-yellow)] text-[var(--burgundy)]"
    >
      <div className="mx-auto px-5 pt-16 pb-10 sm:px-8 md:px-12 md:pt-24 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(3.3rem,6.5vw,5.4rem)] uppercase leading-[0.9] tracking-[0.01em] text-[var(--burgundy)]">
              {ABOUT.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <AboutBlock {...whoIAm} />
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-4 lg:col-start-5">
            <Reveal delay={0.05}>
              <AboutBlock {...myJourney} spacing="space-y-2" />
            </Reveal>

            <Reveal delay={0.12} className="mt-8">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--burgundy)]">
                <Image
                  src={IMAGES.about.src}
                  alt={IMAGES.about.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 32vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-4 lg:col-start-9 lg:self-center">
            <AboutBlock {...myApproach} />
            <div className="mt-6">
              <EditorialButton variant="on-yellow" href="#projects">
                EXPLORE WORK
              </EditorialButton>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:-mt-28 lg:grid-cols-12">
          <Reveal delay={0.1} className="lg:col-span-4">
            <AboutBlock {...whatIDo} />
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[var(--burgundy)]/20 pt-4">
              {CAPABILITIES.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--burgundy)]"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--muted-burgundy)]" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="mt-10 border-y border-[var(--burgundy)]/20 px-5 py-6 sm:px-8 md:px-12 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          {STRIP_LABELS.map(({ label, Icon }) => (
            <div key={label} className="inline-flex items-center gap-2 text-[var(--burgundy)]/90">
              <Icon className="h-4 w-4 text-[var(--burgundy)]" aria-hidden="true" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.14em] sm:text-[13px]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
