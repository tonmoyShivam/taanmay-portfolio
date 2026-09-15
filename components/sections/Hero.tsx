import Link from "next/link";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="hero" className="hero-screen">
      <div className="hero">
        {site.available && (
          <div className="availability animate-up delay-1">
            <span className="ping-dot" aria-hidden>
              <span />
              <i />
            </span>
            <span>{site.availableLabel}</span>
          </div>
        )}

        <div className="name-wrap animate-up delay-2 font-display">
          <h1>{site.name}</h1>
        </div>

        <p className="tagline animate-up delay-3">
          {site.taglineParts.before}
          <strong>{site.taglineParts.bold}</strong>
          {site.taglineParts.after}
        </p>

        <div className="cta-row animate-up delay-4">
          <Link href="/about" className="btn btn-primary">
            More about me
          </Link>
        </div>
      </div>
    </section>
  );
}
