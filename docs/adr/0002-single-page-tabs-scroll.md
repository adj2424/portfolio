# 0002: One scrolling page, with tabs that scroll to sections

**Status:** accepted, December 2026. Replaces the detail pages in [0001](0001-next-app-router-with-detail-pages.md); the rest of 0001 stands.

## Context

The detail pages split the portfolio up. It should be one long scroll.

## Decision

- The home page is the only page besides the 404. The detail pages are gone.
- Header tabs scroll to their section. Each landing spot is a GSAP label, named after the section, on the pinned timeline that shows its title.

## Consequences

- Landing spots move with their timelines, so section heights can still change freely.
- Tabs are desktop only, so on mobile only TECHNOLOGIES and CONTACT have labels.
