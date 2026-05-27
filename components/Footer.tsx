import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="px-5 pt-6 pb-6 md:pb-10 bg-navy border-t border-white/10 text-white/55 font-mono text-[11px] tracking-[0.05em] text-center leading-[1.6]">
      {site.footerLine}
      <br />
      <span className="text-white/30">{site.footerSub}</span>
    </footer>
  );
}
