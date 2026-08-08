# Theme

Wires up the app's color scheme via [`next-themes`](https://github.com/pacocoursey/next-themes).

## Status

Dark-mode-first MVP: `ThemeProvider` defaults to (and currently only fully
designs) the dark theme. It's already structured the way a real light/dark
toggle would need, so a future contributor can:

1. Design light-mode token values in `src/app/globals.css` (the `:root`
   block already exists — currently identical to `.dark`).
2. Add a toggle control (e.g. in `features/navigation`) that calls
   `useTheme()` from `next-themes`.

No changes to `ThemeProvider` itself should be required.

## Files

- `theme-provider.tsx` — wraps the app in `next-themes`' provider.
