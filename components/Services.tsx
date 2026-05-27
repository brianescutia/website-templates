import { site } from "@/config/site";
import { H2, SectionLabel, Sub } from "./ui";
import { Icon } from "./Icon";

export function Services() {
  return (
    <section id="services" className="px-5 py-8 md:px-8 md:py-20 bg-bg">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>What we fix</SectionLabel>
        <H2>
          {site.servicesHeading[0]}
          <br />
          {site.servicesHeading[1]}
        </H2>
        <Sub>{site.servicesSub}</Sub>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-4">
          {site.services.map((s, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-4 border border-line flex flex-col gap-3 min-h-[132px] md:min-h-[170px]"
            >
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-[10px] bg-brand-soft text-brand grid place-items-center">
                <Icon name={s.icon} />
              </div>
              <div>
                <div className="font-display font-semibold text-[15.5px] md:text-base -tracking-[0.015em]">
                  {s.title}
                </div>
                <div className="font-body text-[12.5px] md:text-[13.5px] text-muted mt-0.5 leading-snug">
                  {s.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 px-4 py-3.5 bg-ink text-white rounded-2xl flex items-center gap-3 md:px-6 md:py-5">
          <div className="flex-1">
            <div className="font-display font-semibold text-[15px] md:text-lg">
              {site.notSureCopy.title}
            </div>
            <div className="font-body text-[12.5px] md:text-sm text-white/65 mt-0.5">
              {site.notSureCopy.desc}
            </div>
          </div>
          <a
            href="#quote"
            className="bg-brand text-white no-underline px-3 py-2.5 rounded-[9px] font-body font-semibold text-[13px] md:text-sm whitespace-nowrap hover:bg-brand-dark"
          >
            {site.notSureCopy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
