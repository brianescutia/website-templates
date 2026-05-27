import { site } from "@/config/site";
import { Icon } from "./Icon";

export function StickyCall() {
  return (
    <div
      aria-hidden="false"
      className="md:hidden fixed left-0 right-0 bottom-0 z-30 px-3 pt-2.5 pb-7 pointer-events-none"
      style={{
        background:
          "linear-gradient(180deg, rgba(241,236,223,0) 0%, rgba(14,36,64,0.85) 60%)",
      }}
    >
      <a
        href={site.phoneHref}
        aria-label={`Call ${site.name} at ${site.phoneDisplay}`}
        className="pointer-events-auto flex items-center justify-between gap-3 pl-4 pr-3.5 py-3 rounded-full bg-brand text-white no-underline shadow-brandLg"
      >
        <span className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-white/[0.18] grid place-items-center">
            <Icon name="phone" size={18} />
          </span>
          <span>
            <span className="block font-mono text-[9.5px] tracking-[0.12em] uppercase opacity-85">
              {site.stickyCall.eyebrow}
            </span>
            <span className="block font-display font-semibold text-[15px] -tracking-[0.01em]">
              {site.phoneDisplay}
            </span>
          </span>
        </span>
        <span className="px-2.5 py-1.5 rounded-full bg-black/[0.18] font-mono text-[9.5px] tracking-[0.1em] uppercase">
          {site.stickyCall.pill}
        </span>
      </a>
    </div>
  );
}
