import { site } from "@/config/site";
import { H2, SectionLabel } from "./ui";

export function HowItWorks() {
  return (
    <section id="how" className="px-5 py-9 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionLabel>How it works</SectionLabel>
        <H2>{site.howHeading}</H2>

        <ol className="list-none p-0 mt-6 md:mt-10 grid md:grid-cols-3 gap-3 md:gap-5">
          {site.steps.map((s, i) => (
            <li
              key={i}
              className="bg-card rounded-[18px] p-[18px] md:p-7 border border-line flex md:flex-col gap-4 items-start"
            >
              <div className="shrink-0 w-11 h-11 md:w-14 md:h-14 rounded-xl bg-cream2 text-ink grid place-items-center font-display font-semibold text-[20px] md:text-2xl -tracking-[0.02em]">
                0{i + 1}
              </div>
              <div className="flex-1 pt-0.5">
                <div className="font-display font-semibold text-[17px] md:text-xl -tracking-[0.015em]">
                  {s.title}
                </div>
                <div className="font-body text-[13.5px] md:text-[15px] text-muted mt-1.5 leading-[1.45]">
                  {s.desc}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
