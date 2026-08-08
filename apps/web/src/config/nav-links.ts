export interface NavLink {
  label: string;
  href: string;
  /** Marks routes that don't have real content yet (Milestone 1 placeholders). */
  comingSoon?: boolean;
}

/**
 * Primary navigation. Add an entry here to add a link to both the desktop
 * nav and the mobile sheet — both read from this single list.
 */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Leaderboard", href: "/leaderboard", comingSoon: true },
];
