"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { Btn, H2, SectionLabel, Sub } from "./ui";
import { Icon } from "./Icon";

type FormState = {
  name: string;
  phone: string;
  vehicle: string;
  service: string;
  notes: string;
  /** Honeypot — real users never fill this. Bots usually do. */
  company: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  vehicle: "",
  service: site.form.serviceOptions[0],
  notes: "",
  company: "",
};

const fieldClass =
  "w-full px-3.5 py-3 rounded-[11px] border border-line bg-white text-ink font-body text-[15px] outline-none focus:border-ink/40 focus:ring-2 focus:ring-ink/10";

const labelClass =
  "block mb-1.5 font-mono text-[10.5px] text-muted uppercase tracking-[0.08em] font-medium";

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const set =
    <K extends keyof FormState>(k: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (form.company) {
      // Honeypot tripped — silently succeed so bots don't retry.
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    const payload = {
      name: form.name,
      phone: form.phone,
      vehicle: form.vehicle,
      service: form.service,
      notes: form.notes,
      submittedAt: new Date().toISOString(),
      source: "website-quote-form",
    };

    const endpoint = site.form.endpoint;

    if (!endpoint) {
      // No endpoint configured — log and show success in development.
      if (typeof window !== "undefined") {
        console.info("[QuoteForm] No endpoint configured. Payload:", payload);
      }
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us instead.",
      );
    }
  }

  function reset() {
    setForm(initial);
    setStatus("idle");
    setErrorMsg("");
  }

  return (
    <section
      id="quote"
      className="px-5 py-9 md:px-8 md:py-20 bg-cream2 border-t border-b border-line"
    >
      <div className="mx-auto max-w-3xl">
        <SectionLabel>Free estimate</SectionLabel>
        <H2>{site.form.heading}</H2>
        <Sub>{site.form.sub}</Sub>

        {status === "success" ? (
          <div className="mt-6 p-6 rounded-[18px] bg-white border border-line text-center">
            <div className="w-12 h-12 rounded-full mx-auto bg-[#E7F4EC] text-[#1F9D55] grid place-items-center">
              <Icon name="check" />
            </div>
            <div className="font-display font-semibold text-xl -tracking-[0.02em] mt-3.5">
              {site.form.successHeading(form.name.split(" ")[0] ?? "")}
            </div>
            <div className="font-body text-sm text-muted mt-2 leading-[1.45]">
              {site.form.successBody}
            </div>
            <button
              onClick={reset}
              className="mt-4 bg-transparent border-0 font-body text-[13px] text-brand font-semibold cursor-pointer"
            >
              Send another →
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-6 bg-white rounded-[18px] p-5 md:p-7 border border-line flex flex-col gap-3.5"
            noValidate
          >
            {/* Honeypot — hidden from humans, irresistible to bots */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px overflow-hidden"
            >
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={set("company")}
              />
            </div>

            <div>
              <label htmlFor="name" className={labelClass}>
                Your name
              </label>
              <input
                id="name"
                name="name"
                className={fieldClass}
                value={form.name}
                onChange={set("name")}
                placeholder="Maria Lopez"
                autoComplete="name"
                required
              />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                className={fieldClass}
                value={form.phone}
                onChange={set("phone")}
                placeholder="(661) 555-0123"
                autoComplete="tel"
                required
              />
            </div>
            <div>
              <label htmlFor="vehicle" className={labelClass}>
                Year, make &amp; model
              </label>
              <input
                id="vehicle"
                name="vehicle"
                className={fieldClass}
                value={form.vehicle}
                onChange={set("vehicle")}
                placeholder="2014 Honda Civic"
                required
              />
            </div>
            <div>
              <label htmlFor="service" className={labelClass}>
                What can we help with?
              </label>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={set("service")}
                className={`${fieldClass} appearance-none pr-10 bg-no-repeat bg-[right_14px_center]`}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23151311' stroke-width='2' stroke-linecap='round'><path d='M6 9l6 6 6-6'/></svg>\")",
                }}
              >
                {site.form.serviceOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="notes" className={labelClass}>
                Anything else?{" "}
                <span className="normal-case text-muted">(optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                className={`${fieldClass} resize-none h-[86px] font-body`}
                value={form.notes}
                onChange={set("notes")}
                placeholder="Hearing a grinding noise when I brake, mostly in the morning…"
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded-[11px] border border-brand/30 bg-brand/[0.06] text-brand-dark text-[13px] px-3.5 py-3"
              >
                {errorMsg || "We couldn't send that — please call us instead."}
              </div>
            )}

            <Btn
              primary
              icon={<Icon name="arrow" />}
              type="submit"
              disabled={status === "submitting"}
              className="mt-1"
            >
              {status === "submitting" ? "Sending…" : site.form.submitCta}
            </Btn>
            <div className="font-mono text-[10.5px] text-muted text-center tracking-[0.04em]">
              {site.form.privacyNote}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
