import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function BrandMonogram({ className = "h-5 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 20C10.5 20 14.5 14 14.5 4M3 4C10.5 4 14.5 10 14.5 20"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M33 4C25.5 4 21.5 10 21.5 20M33 20C25.5 20 21.5 14 21.5 4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <rect x="16.5" y="10.5" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

export function EditorialSeal({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center text-[var(--butter-yellow)]/75 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full animate-seal-spin" fill="none">
        <defs>
          <path
            id="editorial-seal-circle"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="60" cy="60" r="30" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <text fill="currentColor" fontSize="7.4" fontWeight="600" letterSpacing="2.4">
          <textPath href="#editorial-seal-circle" startOffset="0%">
            BUSINESS · SYSTEMS · FINANCE · CREATIVITY ·
          </textPath>
        </text>
      </svg>
      <BrandMonogram className="absolute h-4 w-6 text-[var(--butter-yellow)]" />
    </div>
  );
}

interface EditorialButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "on-burgundy" | "on-yellow";
  external?: boolean;
  disabled?: boolean;
  className?: string;
}

export function EditorialButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "on-burgundy",
  external = false,
  disabled = false,
  className = "",
}: EditorialButtonProps) {
  const isLight = variant === "on-burgundy";
  const circle = isLight
    ? "border-[var(--butter-yellow)]/65 text-[var(--butter-yellow)] group-hover:bg-[var(--butter-yellow)] group-hover:text-[var(--burgundy)]"
    : "border-[var(--burgundy)]/65 text-[var(--burgundy)] group-hover:bg-[var(--burgundy)] group-hover:text-[var(--butter-yellow)]";
  const pill = isLight
    ? "bg-[var(--butter-yellow)] text-[var(--burgundy-dark)] group-hover:bg-[var(--cream)]"
    : "bg-[var(--burgundy)] text-[var(--butter-yellow)] group-hover:bg-[var(--burgundy-dark)]";

  const body = (
    <>
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${circle}`}
      >
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
      <span
        className={`flex h-9 items-center rounded-full px-5 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${pill}`}
      >
        {children}
      </span>
    </>
  );

  const shared = `group inline-flex items-center gap-1.5 whitespace-nowrap select-none transition-transform duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={shared}
      >
        {body}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${shared} cursor-pointer`}
    >
      {body}
    </button>
  );
}
