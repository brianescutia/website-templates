import { site } from "@/config/site";
import { H2, SectionLabel } from "./ui";
import { Icon } from "./Icon";

export function WhyChooseUs() {
  return (
    <section className="px-5 py-9 md:px-8 md:py-20 bg-ink text-white">
      <div className="mx-auto max-w-6xl">
        <SectionLabel tone="yellow">{site.whyLabel}</SectionLabel>
        <H2 className="text-white">
          {site.whyHeading[0]}
          <br />
          {site.whyHeading[1]}
        </H2>

        <div className="mt-6 md:mt-10 md:grid md:grid-cols-2 md:gap-x-10">
          {site.why.map((r, i, arr) => {
            const isLastOddOnMobile = i === arr.length - 1;
            return (
              <div
                key={i}
                className={`flex gap-3.5 py-[18px] md:py-6 border-t border-white/10 ${
                  isLastOddOnMobile ? "border-b md:border-b-0" : ""
                }`}
              >
                <div className="w-[38px] h-[38px] rounded-[10px] shrink-0 bg-yellow/[0.14] text-yellow grid place-items-center">
                  <Icon name={r.icon} />
                </div>
                <div>
                  <div className="font-display font-semibold text-base md:text-lg -tracking-[0.015em] text-white">
                    {r.title}
                  </div>
                  <div className="font-body text-[13.5px] md:text-sm text-white/65 mt-1 leading-[1.45]">
                    {r.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
