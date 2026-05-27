import type { IconName } from "@/config/site";

type Props = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

const PATHS: Record<IconName, { fill?: boolean; sw?: number; d: React.ReactNode }> = {
  oil: {
    d: (
      <>
        <path d="M12 3l4 5a5 5 0 11-8 0l4-5z" />
        <path d="M9 14a3 3 0 003 3" />
      </>
    ),
  },
  brake: {
    d: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
      </>
    ),
  },
  ac: { d: <path d="M12 3v18M5 7l14 10M5 17L19 7" /> },
  tire: {
    d: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
      </>
    ),
  },
  diag: { d: <path d="M3 13h4l2-5 3 10 2-7 2 4h5" /> },
  battery: {
    d: (
      <>
        <rect x="3" y="8" width="16" height="11" rx="2" />
        <path d="M7 5v3M15 5v3M21 12v3M9 13h4M11 11v4" />
      </>
    ),
  },
  trans: {
    d: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="M6 8.5v7a2.5 2.5 0 002.5 2.5h7M18 15.5v-7a2.5 2.5 0 00-2.5-2.5h-7" />
      </>
    ),
  },
  susp: {
    d: (
      <>
        <path d="M5 5v14M19 5v14" />
        <path d="M5 8l4 2-4 2 4 2-4 2M19 8l-4 2 4 2-4 2 4 2" />
      </>
    ),
  },
  phone: {
    d: (
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    ),
  },
  pin: {
    d: (
      <>
        <path d="M12 22s7-7.5 7-13a7 7 0 10-14 0c0 5.5 7 13 7 13z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
  },
  clock: {
    d: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  check: { d: <path d="M4 12.5l5 5L20 6" /> },
  shield: {
    d: (
      <>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
        <path d="M9 12.5l2 2 4-4" />
      </>
    ),
  },
  family: {
    d: (
      <>
        <circle cx="8" cy="8" r="2.5" />
        <circle cx="16" cy="8" r="2.5" />
        <path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M11 19c0-3 2.5-5 5-5s5 2 5 5" />
      </>
    ),
  },
  van: {
    d: (
      <>
        <path d="M3 16V8h11l4 4h3v4" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
        <path d="M9 17h6" />
      </>
    ),
  },
  star: {
    fill: true,
    sw: 0,
    d: (
      <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.6 1.4 6.6L12 17l-6 3.5 1.4-6.6L2.5 9.3l6.6-.7L12 2.5z" />
    ),
  },
  arrow: { d: <path d="M5 12h14M13 6l6 6-6 6" /> },
  plus: { sw: 2, d: <path d="M12 5v14M5 12h14" /> },
  minus: { sw: 2, d: <path d="M5 12h14" /> },
  mail: {
    d: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>
    ),
  },
  wrench: {
    d: (
      <>
        <path d="M14.5 3a5 5 0 015 6.5L21 11l-2 2-1.5-1.5A5 5 0 0111 6.5L13 8.5l2-2L13 4.5 14.5 3z" />
        <path d="M13 11l-8 8-3-3 8-8" />
      </>
    ),
  },
};

export function Icon({ name, size = 22, strokeWidth, className }: Props) {
  const cfg = PATHS[name];
  const sw = strokeWidth ?? cfg.sw ?? 1.75;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={cfg.fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {cfg.d}
    </svg>
  );
}
