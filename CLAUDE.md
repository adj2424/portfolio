# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio ([alanjiang.xyz](https://www.alanjiang.xyz/)) built around smooth scrolling, scroll-driven animation and a 2D physics scene. Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 3, GSAP, Matter.js and Lenis.

**Deployments are off.** `vercel.json` sets `git.deploymentEnabled` to `false`, so pushes don't deploy. To launch, set it to `{ "main": true }` and push `main`.

## Commands

```bash
npm install        # install dependencies (Node 22)
npm run dev        # dev server on http://localhost:3000
npm run typecheck  # generate route types, then type-check
npm run lint       # ESLint
npx eslint . --fix # auto-fix lint
npm run build      # production build
npm run start      # serve the production build
```

- `next build` does not lint, so run `npm run lint` separately.
- There is no test runner. Type-check and lint must pass before a task is done, and visual changes need checking in the browser at desktop and mobile widths.
- Check scroll restoration and pinning on the production build. In development, StrictMode mounts new pages twice, which briefly removes the pins and makes Back land in the wrong place.
- Keep `npm run build` for final verification, not routine iteration.

## Git

**Never commit unless the user explicitly asks for it.** Leave changes in the working tree for review. Being asked to make a change is not a request to commit it, and approval for one commit does not cover later ones. This overrides any skill that says to commit, including `/implement` and `/implement-spec`.

## Architecture

`src/app/layout.tsx` holds everything that outlives a page: the providers, `Cursor`, `Loading` and the header, which is written in the layout itself. The only route is `/` (Hero, About, Works, Technologies and Contact sections in scroll order), plus the 404 page. Both are static. Pages are server components; `'use client'` goes on the parts that animate or react.

**Content.** Text and data are hardcoded in the section that shows them; there is no shared content folder. Social links and the email address are in `Contact.tsx`.

**Shared state.** Three providers, split so a change re-renders only what needs it. `useLenis()` gives the Lenis instance. `useCursor()` gives stable setters for the cursor, and only `Cursor` reads the values with `useCursorState()`. `useNavigate()` scrolls to a section (`/#about`) or, from the 404 page, opens the home page behind the wipe; use `TransitionLink` or `RollingLink` rather than `next/link` directly.

**Scroll pipeline.** `ScrollProvider` creates the only Lenis instance, after `document.fonts.ready`, drives it from `gsap.ticker` and forwards its scroll events to `ScrollTrigger.update`. `lenis` is therefore `null` on first render. Animations that depend on it return early while it is `null` and list it in the `useGSAP` `dependencies` with `revertOnUpdate: true`. On a route change it refreshes ScrollTrigger and scrolls to the section in the hash, else the top, or to the remembered position after Back or Forward.

**Header tabs.** A tab lands on the GSAP label named after its section, found by `getSectionScroll`. The labels sit on the pinned timelines; `works` is at the end of `AboutDesktop`, which shows the WORKS title. Move a label to change where its tab lands.

**Scroll timelines.** About, Technologies and Contact are pinned with scrubbed ScrollTriggers; Works is pinned only on mobile, and Hero is a looping marquee with no ScrollTrigger. Pinned timelines end with an empty `.to({}, {}, 100)`, so positions and durations read as approximate percentages of the scroll distance. `AboutMobile` ends at 110 instead.

**Pins and React.** GSAP moves a pinned element into a spacer. If React later inserts something directly before that element it throws. Anything that mounts late or conditionally next to a pinned element needs its own permanent wrapper, as in `Works.tsx`.

**Desktop and mobile.** Mobile means under 550px wide or a mobile user agent. `device-script.ts` decides it before first paint and sets `data-device` on `<html>`. Style with the `mob:` and `desk:` Tailwind variants where possible, because they are right on first paint. `useIsMobile()` is `true` while hydrating, then correct; use it when the component tree itself differs. Mobile has no custom cursor, loader, physics scene or header tabs, on purpose.

**Stacking.** `<main>` is isolated, so a z-index inside a page can't rise above the header (3), wipe and loader (4) or cursor (5). Never put a transform on `<main>` or its parents: it breaks pinning and the header's blend mode.

**Physics.** `createPillScene` owns Matter.js and returns `drop`, `place` and `destroy`. `pills.ts` lists which pills fall at which timeline position and draws the age pill, so it follows the birthday. In `About.tsx`, `Matter` layers the scene over the About text. The timelines in `Matter` and `AboutDesktop` pin separately but both end at `750% top`; change them together. Matter.js is imported on demand, so phones never download it.

**Prerendered dates.** Use `useAge()` and `useYear()`, not `new Date()`, in anything rendered. The HTML can be older than the visit.

**Font sizes.** `text-sm` to `text-4xl` are redefined in `globals.css` from the variables `--text-sm` to `--text-4xl`, which change per breakpoint, and those values win over `tailwind.config.js`. The root font size also drops from 16px to 9px across the breakpoints, so every `rem` value scales with it. `getFontSize('.text-2xl')` reads the computed size from the first matching element, and returns 0 if there is none, so some animations rely on that class being present on the page.

## Conventions

Follow these in new code, and bring existing code in line when you are already changing it.

**React and TypeScript**
- Function components and hooks only, with named exports and one main component per file. A component used by a single file lives in that file. The exception is client code for a server page or layout, such as `NextPage`, which needs its own `'use client'` file. Files in `src/app/` use the default export Next.js needs.
- Import from `src/` through the `@/` alias, not relative paths.
- No `any`, `@ts-ignore` or disabled lint rules unless unavoidable.

**GSAP**
- Import `gsap`, `ScrollTrigger` and `useGSAP` from `@/gsap-setup`, which registers every plugin once.
- Use `useGSAP()` with a `scope` ref, not `useEffect`. Wrap event-handler animations in `contextSafe`.
- Prefer a timeline over chained tweens.
- Kill any ScrollTrigger created outside a `useGSAP` scope on unmount.
- New animations respect `prefers-reduced-motion`.

**Matter.js**
- Go through `createPillScene`, and call its `destroy` on unmount.
- Use Matter's `Runner`, not a custom loop.
- GSAP moves the canvas container and Matter.js moves the bodies inside it. Never let both position the same element.

**Lenis**
- Use the shared instance from context. Never create a second one or a separate `requestAnimationFrame` loop.

**Styling**
- Use Tailwind utilities in JSX. Keep `globals.css` for global styles.
- Use the color and font tokens in `tailwind.config.js` (`accent`, `light`, `dark`, `font-inter`) over arbitrary values.

**Units**

Use only these. Write values in brackets (`mt-[3rem]`), never Tailwind's number scale (`mt-12`). Zero and keywords (`top-0`, `w-full`) are fine.

| Unit | Use for |
|---|---|
| `rem` | The default: spacing, sizes and screen-edge offsets (`1.5rem`). Steps of `0.5rem` below `2rem`, whole numbers from there up. |
| `%` | A share of the parent. Page content is `w-[91%]`. |
| `vw` | Horizontal only: tracks, gaps inside full-width rows, and fitted titles. |
| `h-screen` / `svh` | `h-screen` for pinned or full-screen sections, `svh` for other screen-relative heights. |
| `px` | Only lines, the cursor, canvas and pointer maths, and limits inside `min()`, `max()` or `clamp()`. |
| none | Line height. |

- Never use `em`. A box that has to match its text uses the size's variable, as in `h-[calc(var(--text-md)*1.5)]`. Fitted titles calculate it from their own font size, as in `NextPage`.
- Text uses `text-sm` to `text-4xl`. The exception is titles fitted to the screen, sized in `vw` and capped in `rem`. Never put `mob:` or `desk:` on a text size: it skips the breakpoint overrides.
- Use `clamp()` only when both limits can apply, otherwise `min()` or `max()`.
- In GSAP, move things with `xPercent`/`yPercent`, and get pixel sizes from `getFontSize` or `remToPixels`.
- Exceptions, not to copy: the `160px` Works rows, which keep five tech lines from overflowing on phones, and the `8rem` loader count.

**Not there yet.** These still break the unit rules:
- `24px` edge offsets: `layout.tsx` (header), `Hero`, `Contact`.
- `92%` widths: `layout.tsx` (header), `Hero`.
- `px` nudges: `3px` in `Technologies`, `9px` in `RollingLink`.
- `clamp()` with one working limit: `Contact`, `Works`.

## Boundaries

- Never commit secrets or `.env` files.
- Ask before adding a dependency. GSAP, Matter.js and Lenis cover the animation, physics and scrolling needs.
- Explain any change to `next.config.ts`, `vercel.json`, `tailwind.config.js`, `eslint.config.js` or `tsconfig.json`.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `adj2424/portfolio`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created when first needed. See `docs/agents/domain.md`.
