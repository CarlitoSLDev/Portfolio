# Design

Visual language and the reasoning behind it. For file/component structure see [system.md](./system.md).

## Design read

Solo developer portfolio for recruiters and hiring managers. Dual positioning: "IT Support Specialist & AI-Assisted Developer" — Carl's actual day job (IT support/networking) plus the app-building work showcased in Projects. Clean/minimal language, but deliberately not the templated AI-portfolio look: no centered hero over a purple gradient, no three-equal-cards feature row, no Inter-everywhere, no fake div-screenshots.

Dials (see any `design-taste-frontend`-style skill for what these mean): `DESIGN_VARIANCE: 6`, `MOTION_INTENSITY: 5`, `VISUAL_DENSITY: 3`.

## Color

Tokens live in `app/globals.css` as CSS variables, remapped into Tailwind via `@theme inline` (`bg-background`, `text-foreground`, `bg-surface`, `border-border`, `text-muted`, `bg-accent`/`text-accent-foreground`). One accent color, locked across every section and both themes — never introduce a second hue.

| Token | Light | Dark |
|---|---|---|
| `background` | `#fafafa` | `#09090b` |
| `foreground` | `#18181b` | `#fafafa` |
| `surface` (cards) | `#f4f4f5` | `#18181b` |
| `border` | `#e4e4e7` | `#27272a` |
| `muted` (secondary text) | `#71717a` | `#a1a1aa` |
| `accent` | `#059669` (emerald-600) | `#34d399` (emerald-400) |
| `accent-foreground` (text on accent) | `#ffffff` | `#09090b` |

Neutral base is zinc, not warm gray or the beige/brass premium-consumer palette (irrelevant here, but noted so nobody "improves" it toward that later). Accent is emerald rather than the default AI blue/purple, and rather than the personal-finance project's own purple branding (visible in its screenshot) — deliberately different so the portfolio doesn't read as a reskin of one of its own projects.

Theme is applied via `data-theme` on `<html>`, not a Tailwind `dark:` class strategy — see system.md's Theming mechanism section for the full pipeline (inline pre-hydration script, `localStorage`, manual toggle).

## Typography

Geist + Geist Mono via `next/font/google` (`app/layout.tsx`), exposed as `--font-sans` / `--font-mono`. No serif anywhere — this is not an editorial/luxury brief. Geist Mono is used only for small metadata (experience-timeline dates in `about.tsx`).

Headline scale (`hero.tsx`): `text-3xl sm:text-4xl md:text-5xl lg:text-6xl`. The mobile size was deliberately dropped from `text-4xl` to `text-3xl` so "IT Support Specialist, / AI-Assisted Developer." wraps to exactly 2 lines at a 375px viewport instead of 4 — font scale and headline length were tuned together, not left to wrap however they land.

Section headings are a flat `text-3xl font-semibold` (`About`, `Skills`, `Selected work`, `Let's talk`) with no eyebrow/label above them. This was a deliberate choice: with 5 sections, an eyebrow on every one would read as templated; the section heading alone is enough context.

## Shape

One radius system, used consistently:

- **Pills** (`rounded-full`) — every button/CTA and the resume/nav pill
- **`rounded-2xl`** — cards, images, photo frames (project cards, hero photo, skill panels)
- **`rounded-lg`** — form inputs

Don't introduce a fourth radius value or mix these roles.

## Layout families

Five sections, five distinct compositions, so no two in a row repeat the same layout shape:

1. **Hero** — asymmetric split (text left, photo right on `lg:`; photo becomes a small avatar above the headline on mobile since there's no room for a side-by-side split)
2. **About** — vertical bio block + a divided timeline list (not a card grid)
3. **Skills** — two tinted/untinted panels side by side (one subtly accent-tinted to differentiate the "AI-Assisted Development" cluster without introducing a second color)
4. **Projects** — a 2-up card grid (only 2 items exist, so this isn't the banned "three equal cards" pattern)
5. **Contact** — direct-info list + form, asymmetric split again but with different content weight than the hero

## Real assets, not placeholders

The hero photo and both project preview images are genuine (a real headshot, real Playwright-captured screenshots of the live apps) — never div-based fake screenshots or stock photography. If a project's live UI changes, recapture the screenshot rather than letting it go stale; see system.md for how.

## Motion

`components/reveal.tsx` wraps Motion's `whileInView` (`once: true, amount: 0.2`, `opacity`/`y` fade-slide, `ease: [0.16, 1, 0.3, 1]`) around each section's content. This is the only motion in the site besides CSS hover/active transitions on buttons and cards (`active:scale-[0.98]`, image `scale` on card hover). It's intentionally restrained — motion should announce content arriving on scroll, not decorate. Respects `prefers-reduced-motion` via both `useReducedMotion()` in `reveal.tsx` and a global CSS override in `globals.css` that collapses all animation/transition durations to near-zero.

Note for anyone reviewing screenshots: a `whileInView` reveal will not fire during an automated *full-page* screenshot capture that doesn't actually scroll the page — sections below the fold can appear blank in that specific capture method. This is a tooling artifact, not a bug; verify by scrolling incrementally (or just trust real user scrolling, which does trigger it).

## Mobile-specific decisions

- The hero's `min-h-[calc(100dvh-4rem)]` (forces near-full-viewport height for the split layout) only applies at `lg:` and above. Early in the build this was unconditional, which on mobile left a large empty gap below the CTAs since short hero content didn't fill a forced full-viewport height. Mobile now sizes to its content plus `py-14 sm:py-20` padding.
- Section vertical rhythm is `py-16 md:py-24` (not a flat `py-24`) so the four content sections don't over-pad on small screens.
- Icon-only buttons (hamburger, theme toggle) are `h-10 w-10` (40px) rather than 36px, closer to a comfortable tap target.

## Content voice

Plain, functional labels. Zero em-dashes anywhere (headlines, body, captions — no exceptions). No filler verbs ("elevate", "seamless", "unleash", "revolutionize"). No duplicate-intent CTAs — "Contact" appears once as an action (nav link + hero secondary CTA point at the same `#contact` anchor, not two different competing asks). Numbers used in copy come from what's actually visible in the captured screenshots (e.g. the finance app's real dashboard copy), not invented stats.

## Future: real contact backend

If a real (non-`mailto:`) contact flow is ever wanted, wire an `app/api/contact/route.ts` using an email API (e.g. Resend) and replace the `mailto:` branch in `contact-form.tsx` with a `fetch` call, adding loading/success/error UI states (per the "full interaction cycle" rule — don't ship a form that only has a happy path). Requires an API key in `.env.local` (gitignored).
