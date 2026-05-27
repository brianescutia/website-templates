import { site } from "@/config/site";
import { H2, SectionLabel } from "./ui";
import { Icon } from "./Icon";

export function Testimonials() {
  return (
    <section className="py-9 md:py-20 pl-5 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>{site.reviewsLabel}</SectionLabel>
        <H2 className="pr-5 md:pr-0">
          {site.reviewsHeading[0]}
          <br />
          {site.reviewsHeading[1]}
        </H2>

        <div className="mt-6 flex gap-3 overflow-x-auto pr-5 md:pr-0 snap-x-scroll md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
          {site.testimonials.map((r, i) => (
            <article
              key={i}
              className="flex-[0_0_280px] md:flex-auto bg-card rounded-[18px] p-[18px] md:p-7 border border-line flex flex-col gap-3 snap-start"
            >
              <div className="flex gap-0.5 text-brand">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Icon key={j} name="star" size={16} />
                ))}
              </div>
              <p className="font-display font-medium text-[17.5px] md:text-xl leading-[1.3] -tracking-[0.015em] m-0 [text-wrap:pretty]">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-2.5 mt-auto pt-2.5 border-t border-lineSoft">
                <div className="w-9 h-9 rounded-full bg-cream2 text-ink2 grid place-items-center font-display font-semibold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-body text-[13px] font-semibold">
                    {r.name} · {r.town}
                  </div>
                  <div className="font-mono text-[10.5px] text-muted mt-0.5 tracking-[0.05em]">
                    {r.vehicle}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
