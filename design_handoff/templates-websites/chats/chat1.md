# Auto Repair Landing Page

_Started 2026-05-27 02:19 UTC_

---

## User

Design a modern landing page for a local auto repair shop in Bakersfield/Arvin, California.

The business helps customers request estimates, ask about repairs, and avoid missed follow-ups. The tone should be trustworthy, local, simple, and professional — not too corporate.

Create a mobile-first homepage with these sections:
- Hero section with strong headline and call-to-action
- Services
- Why choose us
- How it works
- Quote request form
- Testimonials
- FAQ
- Contact/location section
- Sticky call button on mobile

Visual style:
- Clean modern small-business website
- Friendly local feel
- Strong contrast
- Rounded cards
- Good spacing
- Professional but not luxury
- Should feel like a real shop could use it tomorrow

Make the page ready to hand off to Claude Code for implementation in React/Next.js.

## Assistant

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

I'll commit to strong design choices and build this. Let me lay out the system before coding:

**Design system**
- Shop: "Arvin Auto & Tire Co." — feels like a real local business
- Type: Bricolage Grotesque (display, friendly + chunky) + Geist (body) + Geist Mono (small caps/labels)
- Palette: warm cream `#F5F1E8` background, deep ink `#161616` text, brand red-orange `#D03F1E` (automotive, confident — not luxury), supporting navy `#0E2440` for trust accents
- Rounded 16–24px cards, generous spacing, strong contrast, mobile-first at 390px in an iOS frame
- Imagery: striped placeholders with mono labels (user drops in real shop photos later)

Let me set up files.

_[tool: read_file]_

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: write_file]_

_[tool: write_file]_

Now I'll build the landing page. I'll write the React component, then the host HTML wraps it in an iOS frame inside a design canvas.

_[tool: show_html]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Built a mobile-first landing page for **Arvin Auto & Tire Co.** — invented as a stand-in local shop name. The canvas shows three artboards: the live phone preview, a section index, and handoff notes for the Claude Code agent.

**Design system at a glance**
- Cream `#F1ECDF` background, ink `#151311`, brand red-orange `#D03F1E`, navy `#0E2440` for trust accents, yellow `#F2C744` highlights on the dark bands
- Bricolage Grotesque (display) + Geist (body) + Geist Mono (small caps labels)
- Rounded 16–18px cards, strong contrast, mono labels for that workshop-blueprint feel

**Sections** — TopBar, Hero, Services (8-tile grid), Why Choose Us (dark band), How It Works (3 steps), Quote Form (working React state + success state), Testimonials (horizontal snap scroll), FAQ (accordion), Contact (stylized map placeholder + hours), Sticky Call CTA pinned over the device frame.

**Placeholders to swap before launch:** shop exterior photo, mechanic photo, real Google Maps embed, real review screenshots. Phone, address, and BAR registration number are fabricated — the handoff notes call all this out.

Next steps you might want:
- Color/copy variants exposed via Tweaks
- A desktop breakpoint artboard (currently mobile-only by spec)
- Real photography slots if you have shop photos to drop inPage is live in the preview — scroll the phone artboard to walk through all nine sections.

