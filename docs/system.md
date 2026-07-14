# System

Architecture and file responsibilities for the portfolio. For visual/design rules see [design.md](./design.md).

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@theme inline` tokens in `app/globals.css`, no `tailwind.config` file)
- **Motion** (`motion/react`) for scroll-reveal
- **@phosphor-icons/react** for all icons
- Deployed as a fully static site (every route prerenders at build time)

## Routing

```
app/
  layout.tsx                        root layout: fonts, metadata, theme-init script, Nav + Footer shell
  page.tsx                          home page: composes Hero, About, Skills, Projects, Contact
  globals.css                       Tailwind import + color tokens + global resets
  projects/
    password-manager/page.tsx       case study route, renders <ProjectCaseStudy project={...} />
    personal-finance/page.tsx       case study route, renders <ProjectCaseStudy project={...} />
```

Each case-study page is a thin wrapper: it looks up its `Project` from `lib/content.ts` by slug and exports its own `metadata` (title/description). There is no dynamic `[slug]` route — the two projects are enumerated explicitly since the set is small and static.

## Data flow

`lib/content.ts` is the single source of truth for all copy: `site` (name, contact, resume/GitHub links), `summary`, `experience[]`, `education`, `skills` (two clusters), and `projects[]` (with `slug`, `stack`, `image`, `liveUrl`). Every component imports from here rather than hardcoding text — **update copy in one place, not per-component.**

## Components (`components/`)

| File | Responsibility |
|---|---|
| `nav.tsx` | Sticky header, desktop link row, mobile hamburger menu (client component, `useState` for open/close) |
| `theme-toggle.tsx` | Sun/moon toggle, reads/writes `data-theme` on `<html>` + `localStorage` |
| `hero.tsx` | Split hero: headline/CTAs left, headshot right (`lg:` only); small avatar version shown above the headline on mobile |
| `about.tsx` | Bio + education, plus an experience timeline built from `experience[]` |
| `skills.tsx` | Two-cluster skill grid (IT & Networking / AI-Assisted Development) |
| `projects.tsx` | Maps `projects[]` to `ProjectCard` in a 2-col grid |
| `project-card.tsx` | Home-page project preview card, links to `/projects/[slug]` |
| `project-case-study.tsx` | Shared case-study layout used by both routes under `app/projects/` |
| `contact.tsx` | Contact section shell: direct info (email/phone/location) + `ContactForm` |
| `contact-form.tsx` | Client component; on submit builds a `mailto:` link from the field values (no backend/API route — see below) |
| `footer.tsx` | Email / GitHub / resume-download icon links |
| `reveal.tsx` | Client wrapper around Motion's `whileInView`, used to fade/slide sections in on scroll |

## Theming mechanism

Theme state lives in the `data-theme` attribute on `<html>`, not in React state or a context provider:

1. `app/globals.css` defines light values on `:root`, dark values under `@media (prefers-color-scheme: dark) :root:not([data-theme="light"])` (system fallback), and dark values again under `:root[data-theme="dark"]` (explicit override, wins on equal specificity regardless of system preference).
2. `app/layout.tsx` inlines a blocking `<script>` in `<head>` (`themeInitScript`) that reads `localStorage.theme`, falls back to `matchMedia`, and sets `data-theme` **before** hydration — this avoids a flash of the wrong theme. `<html>` has `suppressHydrationWarning` since this attribute is set outside React's control.
3. `components/theme-toggle.tsx` flips the attribute + writes `localStorage.theme` on click. It renders a same-size empty placeholder until `useEffect` runs on mount, to avoid a server/client markup mismatch (the server has no way to know the visitor's theme).

There is no `next-themes` dependency — this is a deliberately minimal hand-rolled version of the same pattern.

## Contact form

No backend. `contact-form.tsx` is a controlled form (`name`, `email`, `message` in `useState`) that, on submit, URL-encodes the fields into a `mailto:${site.email}?subject=...&body=...` link and navigates to it, which opens the visitor's email client with the message pre-filled. This was a deliberate choice over a half-built API route: there's no email-sending API key configured, and a fake "success" state with no real backend would be dishonest. If a real backend is added later, this is the file to replace — see design.md's "future: real contact backend" note.

## Assets (`public/`)

- `images/carl-mayorga.jpg` — headshot, used in `hero.tsx` (both the desktop split-hero photo and the mobile avatar)
- `images/password-manager.png`, `images/personal-finance.png` — **real screenshots** captured from the two live project URLs via a one-off Playwright script (not checked into the repo; see below to regenerate)
- `resume.pdf` — Carl's CV, linked from the nav, footer, and hero

To regenerate the project screenshots after either live app's UI changes, run a Playwright script that navigates to each URL and calls `page.screenshot()` into `public/images/`. There's no npm script for this since it's a rare, manual operation — see git history / conversation log for the exact script used.

## Commands

```bash
npm run dev      # dev server, localhost:3000
npm run build    # production build, all routes prerender as static HTML
npm run start    # serve the production build (test on a different port if dev is also running: next start -p 3001)
npm run lint
```

## Verifying changes

There is no test suite (a static marketing/portfolio site doesn't warrant one at this size). Verification is:

1. `npm run build` — must complete with no errors, and the route table should show every page as `○ (Static)`.
2. Visual check in a real or automated browser (Playwright), in **both** light and dark mode, at both a mobile width (~375-390px) and desktop (~1440px). Screenshot-based review is the norm for this project — see design.md's Pre-Flight Check before calling any visual change done.
3. Lighthouse against the **production** server (`next start`), not `next dev` — dev mode is unminified and will show a misleadingly low Performance score. Kill and restart the `next start` process after every rebuild; it does not hot-reload, and Lighthouse against a stale process will report phantom `errors-in-console` / 500s from mismatched build hashes.
