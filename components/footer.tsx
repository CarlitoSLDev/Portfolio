import { EnvelopeSimple, GithubLogo, FileArrowDown } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {site.name} &middot; {site.location}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-muted transition-colors hover:text-accent"
          >
            <EnvelopeSimple size={20} />
          </a>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-accent"
          >
            <GithubLogo size={20} />
          </a>
          <a
            href={site.resumeUrl}
            download
            aria-label="Download resume"
            className="text-muted transition-colors hover:text-accent"
          >
            <FileArrowDown size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
