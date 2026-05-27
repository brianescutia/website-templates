import { site } from "@/config/site";
import { Btn } from "./ui";
import { Icon } from "./Icon";

export function Hero() {
  const { hero } = site;
  return (
    <section className="relative px-5 pt-6 pb-8 md:px-8 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-6xl grid md:grid-cols-[1.1fr_0.9fr] md:gap-12 md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-full bg-white border border-line font-mono text-[11px] text-ink2 font-medium">
            <span className="w-[7px] h-[7px] rounded-full bg-[#1F9D55] shadow-[0_0_0_3px_rgba(31,157,85,0.18)]" />
            {site.openStatus}
          </div>

          <h1 className="font-display font-semibold text-[44px] md:text-[68px] leading-[0.98] tracking-tightest mt-[18px] [text-wrap:balance]">
            {hero.headline.map((line, i) => (
              <span key={i} className="block">
                {i === hero.italicLineIndex ? (
                  <span className="text-brand italic font-medium">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="font-body text-base md:text-lg leading-[1.45] text-ink2 mt-[18px] [text-wrap:pretty] max-w-[480px]">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 mt-5.5 sm:mt-6">
            <a href="#quote" className="contents">
              <Btn
                primary
                icon={<Icon name="arrow" />}
                className="px-[18px] py-4 text-base"
              >
                {hero.primaryCta}
              </Btn>
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-[18px] py-[15px] rounded-xl border-[1.5px] border-ink bg-transparent font-body text-base font-semibold text-ink no-underline hover:bg-ink hover:text-white transition-colors"
            >
              <Icon name="phone" /> Call {site.phoneDisplay}
            </a>
          </div>

          <div className="mt-[26px] md:mt-8 px-4 py-3.5 rounded-2xl bg-cream2 border border-line grid grid-cols-3 gap-2.5 max-w-[480px]">
            {hero.trustStrip.map((item, i) => (
              <div
                key={i}
                className={`text-center ${i ? "border-l border-line pl-2" : ""}`}
              >
                <div className="font-display font-semibold text-[22px] -tracking-[0.02em] leading-none">
                  {item.stat}
                </div>
                <div className="font-mono text-[10px] text-muted mt-1.5 leading-[1.25] uppercase tracking-[0.06em] whitespace-pre-line">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative shop card — visible on desktop only */}
        <div className="hidden md:block">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden relative bg-navy">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 14px, rgba(255,255,255,0) 14px 28px)",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-end p-7 gap-3 text-white">
              <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase opacity-70">
                Shop photo placeholder
              </span>
              <span className="font-display font-medium text-2xl leading-tight max-w-[280px]">
                Same family. Same shop. Same neighbors — since 2008.
              </span>
            </div>
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-yellow text-ink grid place-items-center">
              <Icon name="wrench" size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
