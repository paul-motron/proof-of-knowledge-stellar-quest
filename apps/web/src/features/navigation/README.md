# Navigation

Site-wide header, desktop nav, and mobile slide-in menu.

## Adding a nav link

Add an entry to `src/config/nav-links.ts` — both `SiteHeader` (desktop) and
`MobileNav` render from that single list, so you only edit it once. Set
`comingSoon: true` for routes that don't have real content yet.

## Files

- `components/site-header.tsx` — sticky top bar: logo, desktop links, wallet button, mobile trigger.
- `components/mobile-nav.tsx` — `Sheet`-based slide-in menu for small screens.
- `components/nav-link.tsx` — single link with active-route styling.
- `components/logo.tsx` — brand mark, links home.
