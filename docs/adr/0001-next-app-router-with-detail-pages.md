# 0001: Next.js App Router, with tabs that lead to detail pages

**Status:** accepted, December 2026. Detail pages replaced by [0002](0002-single-page-tabs-scroll.md)

## Context

The site was one scrolling Vite page. The header tabs scrolled to each section using hand-tuned offsets that broke whenever a section changed height. ABOUT, WORKS, TECHNOLOGIES and CONTACT needed room for more detail, and each needed its own address.

## Decision

- Use the Next.js App Router. Every route is prerendered as static HTML.
- Header tabs open detail pages. They no longer scroll the home page.
- The home page keeps its sections and animations. Its work rows still open the external site, not the detail page.
- One Lenis instance lives in the root layout and survives navigation.

## Consequences

- The scroll offsets are gone, so section heights can change freely.
- Anything pinned by ScrollTrigger must be reverted before React removes it, and must not be a direct sibling of something React inserts later.
- Code that reads `window` has to wait until after hydration.
