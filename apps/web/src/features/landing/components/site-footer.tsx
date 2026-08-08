import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 px-4 py-10 text-center text-sm text-muted-foreground sm:px-6">
      <p>
        {siteConfig.name} — open source · MIT ·{" "}
        <a
          href={siteConfig.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
        >
          GitHub
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </p>
    </footer>
  );
}
