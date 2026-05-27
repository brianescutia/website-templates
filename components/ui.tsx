import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  tone?: "brand" | "muted" | "yellow";
};

export function SectionLabel({ children, tone = "brand" }: SectionLabelProps) {
  const color =
    tone === "brand"
      ? "text-brand"
      : tone === "yellow"
        ? "text-yellow"
        : "text-ink2";
  return (
    <div
      className={`inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase font-medium ${color}`}
    >
      <span className="block w-[18px] h-[1.5px] bg-current rounded-sm" />
      {children}
    </div>
  );
}

type H2Props = {
  children: ReactNode;
  className?: string;
};

export function H2({ children, className = "" }: H2Props) {
  return (
    <h2
      className={`font-display font-semibold text-[32px] md:text-[40px] leading-[1.05] tracking-tighter2 mt-3.5 [text-wrap:balance] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Sub({ children }: { children: ReactNode }) {
  return (
    <p className="font-body text-[15.5px] md:text-base leading-[1.5] text-ink2 mt-3 [text-wrap:pretty]">
      {children}
    </p>
  );
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  primary?: boolean;
  icon?: ReactNode;
};

export function Btn({
  primary,
  icon,
  children,
  className = "",
  ...rest
}: BtnProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-[18px] py-[14px] rounded-xl border-0 font-body text-[15.5px] font-semibold text-white cursor-pointer transition-transform active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed";
  const variant = primary
    ? "bg-brand shadow-brand hover:bg-brand-dark"
    : "bg-ink shadow-[0_1px_0_rgba(255,255,255,0.08)_inset] hover:opacity-90";
  return (
    <button {...rest} className={`${base} ${variant} ${className}`}>
      {children}
      {icon}
    </button>
  );
}
