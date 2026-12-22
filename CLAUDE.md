# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page personal portfolio ([alanjiang.xyz](https://www.alanjiang.xyz/)) built around smooth scrolling, scroll-driven animation and a 2D physics scene. React 19, TypeScript (strict), Vite 8, Tailwind CSS 3, GSAP, Matter.js and Lenis. Deployed on Vercel from `main`.

## Commands

```bash
npm install        # install dependencies (Node 22)
npm run dev        # dev server on http://localhost:3000
npx tsc -b         # type-check
npm run lint       # ESLint
npx eslint . --fix # auto-fix lint
npm run build      # type-check and production build
npm run preview    # serve the production build
```

- Type-check with `npx tsc -b`, never `npx tsc --noEmit`: the root `tsconfig.json` only holds project references, so the latter checks no files and always passes.
- There is no test runner. Type-check and lint must pass before a task is done, and visual changes need checking in the browser at desktop and mobile widths.
- Keep `npm run build` for final verification, not routine iteration.

## Git

**Never commit unless the user explicitly asks for it.** Leave changes in the working tree for review. Being asked to make a change is not a request to commit it, and approval for one commit does not cover later ones. This overrides any skill that says to commit, including `/implement` and `/implement-spec`.

## Architecture

`App.tsx` renders `ContextProvider` around `Page`, which stacks the sections in scroll order: Hero, About, Works, Technologies, Contact. `Header`, `Cursor` and `Loading` sit on top as overlays.

**Shared state.** `ContextProvider.tsx` holds the Lenis instance, `isMobile` and the hover state. Read it with `useMyContext()`. Section components are wrapped in `memo`, but the context value is a new object on every update, so each hover change still re-renders every component that calls `useMyContext()`. Only `Hero`, `Matter` and `Loading`, which don't call it, are spared.

**Scroll pipeline.** `ContextProvider` creates the only Lenis instance, after `document.fonts.ready`, drives it from `gsap.ticker` and forwards its scroll events to `ScrollTrigger.update`. `lenis` is therefore `null` on first render. Animations that depend on it return early while it is `null` and list it in the `useGSAP` `dependencies` with `revertOnUpdate: true`.

**Scroll timelines.** About, Technologies and Contact are pinned with scrubbed ScrollTriggers; Works is pinned only on mobile, and Hero is a looping marquee with no ScrollTrigger. Pinned timelines end with an empty `.to({}, {}, 100)`, so positions and durations read as approximate percentages of the scroll distance. `AboutMobile` ends at 110 instead.

**Desktop and mobile.** `isMobile` (width under 550px or a mobile user agent) starts as `true` and is corrected on mount. It switches between `About` and `AboutMobile`, adds a pinned title to `Works` on mobile, and removes `Cursor`, `Loading` and the physics scene on mobile. The biography text is duplicated in `About.tsx` and `AboutMobile.tsx`.

**Physics.** `Matter.tsx` draws the falling pills on a canvas layered over the `About` text. Pills are PNG sprites from `public/pills/`: two are added on mount, and the rest are dropped by callbacks on a timeline. That timeline and the one in `About.tsx` pin separately but both end at `750% top`; change them together.

**Font sizes.** `text-sm` to `text-4xl` are redefined in `index.css`, with overrides per breakpoint, and those values win over `tailwind.config.js`. The root font size also drops from 16px to 9px across the breakpoints, so every `rem` value scales with it. `getFontSize('.text-2xl')` reads the computed size from the first matching element, and returns 0 if there is none, so some animations rely on that class being present on the page.

**Navigation.** `Header` scrolls to the section ids `#hero`, `#about`, `#works`, `#technologies` and `#contact` using hand-tuned offsets. Each offset is a fraction of the total scroll length, so changing any section's height or pin distance shifts all of them. Recheck every link when that happens.

## Conventions

Follow these in new code, and bring existing code in line when you are already changing it.

**React and TypeScript**
- Function components and hooks only, with named exports and one main component per file.
- Import from `src/` through the `@/` alias, not relative paths.
- No `any`, `@ts-ignore` or disabled lint rules unless unavoidable.

**GSAP**
- Use `useGSAP()` with a `scope` ref, not `useEffect`. Wrap event-handler animations in `contextSafe`.
- Prefer a timeline over chained tweens.
- Kill any ScrollTrigger created outside a `useGSAP` scope on unmount.

**Matter.js**
- On unmount, stop the `Runner` and `Render`, clear the `Engine` and the `Composite`, and abort pending sprite loads with an `AbortController`.
- Use Matter's `Runner`, not a custom loop.
- GSAP moves the canvas container and Matter.js moves the bodies inside it. Never let both position the same element.

**Lenis**
- Use the shared instance from context. Never create a second one or a separate `requestAnimationFrame` loop.

**Styling**
- Use Tailwind utilities in JSX. Keep `index.css` for global styles.
- Use the tokens in `tailwind.config.js` (`accent`, `light`, `dark`, `font-inter`) over arbitrary values, and `rem` or other relative units over `px`.

**Not there yet.** The code still differs from these targets:
- GSAP plugins are registered file by file. The target is one `src/gsap-setup.ts` imported by `main.tsx`; until it exists, register plugins where they are used.
- Bodies are built inline in `Matter.tsx`. The target is factory helpers outside the component.
- `Matter.tsx` does not clear the `Composite` on unmount.
- `App.tsx` has a default export. It, `main.tsx`, `ContextProvider.tsx` and `useMyContext.ts` use relative imports.
- `Loading.tsx`, `Technologies.tsx` and `Contact.tsx` run some GSAP code in `useEffect`.
- Several components still use `px` values.

## Boundaries

- Never commit secrets or `.env` files.
- Ask before adding a dependency. GSAP, Matter.js and Lenis cover the animation, physics and scrolling needs.
- Explain any change to `vite.config.ts`, `tailwind.config.js`, `eslint.config.js` or the `tsconfig` files.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues on `adj2424/portfolio`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created when first needed. See `docs/agents/domain.md`.
