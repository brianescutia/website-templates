import { site } from "@/config/site";
import { H2, SectionLabel } from "./ui";
import { Icon } from "./Icon";

export function Contact() {
  return (
    <section
      id="contact"
      className="px-5 py-9 md:px-8 md:py-20 bg-navy text-white"
    >
      <div className="mx-auto max-w-6xl md:grid md:grid-cols-2 md:gap-12 md:items-start">
        <div>
          <SectionLabel tone="yellow">{site.contactLabel}</SectionLabel>
          <H2 className="text-white">
            {site.contactHeading[0]}
            <br />
            {site.contactHeading[1]}
          </H2>
        </div>

        <div>
          {/* Map: real embed if provided, else stylized placeholder */}
          {site.mapEmbedUrl ? (
            <div className="mt-6 md:mt-0 h-[200px] md:h-[280px] rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src={site.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${site.name} location`}
              />
            </div>
          ) : (
            <div
              className="mt-6 md:mt-0 h-[180px] md:h-[280px] rounded-2xl overflow-hidden relative bg-[#0A1B30]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 28px)",
              }}
              aria-label="Map of shop location"
            >
              <div className="absolute top-[55%] left-0 right-0 h-[18px] bg-white/[0.08] -skew-y-3" />
              <div className="absolute top-0 bottom-0 left-[38%] w-3 bg-white/[0.06]" />
              <div className="absolute top-[38%] left-[40%] text-brand">
                <div className="w-8 h-8 rounded-full bg-brand grid place-items-center text-white shadow-[0_0_0_8px_rgba(208,63,30,0.25),0_8px_20px_rgba(0,0,0,0.4)]">
                  <Icon name="pin" size={18} />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3 px-3 py-2.5 rounded-[10px] bg-black/45 backdrop-blur-md font-mono text-[11px] tracking-[0.05em] flex justify-between">
                <span>BEAR MOUNTAIN BLVD</span>
                <span className="text-white/60">ARVIN, CA</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-6 md:mt-12 grid gap-4 md:grid-cols-3">
        <div className="flex gap-3.5">
          <div className="text-yellow shrink-0 mt-0.5">
            <Icon name="pin" />
          </div>
          <div>
            <div className="font-mono text-[10px] text-white/55 uppercase tracking-[0.1em]">
              Address
            </div>
            <div className="font-display font-medium text-base mt-1 leading-[1.3]">
              {site.address1}
              <br />
              {site.address2}
            </div>
          </div>
        </div>
        <div className="flex gap-3.5">
          <div className="text-yellow shrink-0 mt-0.5">
            <Icon name="phone" />
          </div>
          <div>
            <div className="font-mono text-[10px] text-white/55 uppercase tracking-[0.1em]">
              Call us
            </div>
            <a
              href={site.phoneHref}
              className="font-display font-medium text-base mt-1 block text-white no-underline"
            >
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="flex gap-3.5">
          <div className="text-yellow shrink-0 mt-0.5">
            <Icon name="clock" />
          </div>
          <div className="flex-1">
            <div className="font-mono text-[10px] text-white/55 uppercase tracking-[0.1em]">
              Hours
            </div>
            <div className="mt-1.5 flex flex-col gap-1 max-w-[260px]">
              {site.hours.map(([d, h]) => (
                <div
                  key={d}
                  className="flex justify-between font-body text-sm"
                >
                  <span className="text-white/70">{d}</span>
                  <span className="font-medium">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        <a
          href={site.phoneHref}
          className="mt-6 md:mt-10 flex items-center justify-center gap-2.5 px-[18px] py-3.5 rounded-xl bg-brand text-white no-underline font-body text-[15.5px] font-semibold hover:bg-brand-dark md:max-w-xs"
        >
          <Icon name="phone" /> {site.contactCta}
        </a>
      </div>
    </section>
  );
}
