import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="section-pad border-t border-border py-12 pb-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-tight">{site.name}</p>
          <p className="meta mt-2 max-w-sm">{site.tagline}</p>
        </div>
        <div className="meta flex flex-wrap gap-5">
          <Link
            href={site.social.github}
            className="no-underline transition-opacity hover:opacity-70"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
          <Link
            href={site.social.linkedin}
            className="no-underline transition-opacity hover:opacity-70"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </Link>
          <Link href={site.social.email} className="no-underline transition-opacity hover:opacity-70">
            Email
          </Link>
          <Link
            href={site.social.resume}
            className="no-underline transition-opacity hover:opacity-70"
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            Resume
          </Link>
        </div>
      </div>
      <p className="meta mx-auto mt-10 max-w-5xl">© 2026 {site.name}</p>
    </footer>
  );
}
