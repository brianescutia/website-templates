import { site } from "@/config/site";

export function TopBar() {
  return (
    <header className="sticky top-0 z-20 bg-bg/85 backdrop-blur-md border-b border-lineSoft">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-5 py-3.5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 no-underline text-ink">
          <span className="w-8 h-8 rounded-[9px] bg-ink text-bg grid place-items-center font-display font-bold text-[17px] -tracking-[0.04em]">
            {site.initial}
          </span>
          <span className="flex flex-col gap-0.5 leading-none">
            <span className="font-display font-semibold text-[15px] -tracking-[0.02em]">
              {site.short}
            </span>
            <span className="font-mono text-[9.5px] text-muted tracking-[0.1em] uppercase">
              {site.establishedLabel}
            </span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6 font-body text-sm font-medium text-ink2">
          <a href="#services" className="hover:text-ink no-underline text-ink2">
            Services
          </a>
          <a href="#how" className="hover:text-ink no-underline text-ink2">
            How it works
          </a>
          <a href="#quote" className="hover:text-ink no-underline text-ink2">
            Get a quote
          </a>
          <a href="#contact" className="hover:text-ink no-underline text-ink2">
            Contact
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand text-white no-underline font-semibold shadow-brand hover:bg-brand-dark"
          >
            {site.phoneDisplay}
          </a>
        </nav>
        <button
          aria-label="Menu"
          className="md:hidden w-[38px] h-[38px] rounded-[10px] border border-line bg-transparent grid place-items-center text-ink"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
