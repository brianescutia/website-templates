"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { H2, SectionLabel } from "./ui";
import { Icon } from "./Icon";

export function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="px-5 py-9 md:px-8 md:py-20 bg-bg">
      <div className="mx-auto max-w-3xl">
        <SectionLabel>{site.faqLabel}</SectionLabel>
        <H2>
          {site.faqHeading[0]}
          <br />
          {site.faqHeading[1]}
        </H2>

        <div className="mt-5 border-t border-line">
          {site.faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            return (
              <div key={i} className="border-b border-line">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full bg-transparent border-0 cursor-pointer py-[18px] flex items-start justify-between gap-3.5 text-left font-display font-semibold text-[16.5px] md:text-lg -tracking-[0.015em] leading-[1.3] text-ink"
                >
                  <span className="flex-1">{f.q}</span>
                  <span
                    className={`shrink-0 w-7 h-7 rounded-lg grid place-items-center -mt-0.5 transition-colors ${
                      isOpen ? "bg-ink text-white" : "bg-cream2 text-ink"
                    }`}
                  >
                    <Icon name={isOpen ? "minus" : "plus"} size={18} />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  className={`faq-panel ${isOpen ? "open" : ""}`}
                >
                  <div>
                    <p className="font-body text-[14.5px] md:text-[15px] text-ink2 leading-[1.55] m-0 pr-9 pb-[18px]">
                      {f.a}
                    </p>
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
