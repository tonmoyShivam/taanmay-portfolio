import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ContactSection() {
  return (
    <section id="contact" className="section-pad section-y" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="contact-heading">Let&apos;s build something.</SectionHeading>
          <p className="max-w-xl text-secondary">
            Have an idea, opportunity, or project you&apos;d like to discuss?
          </p>
          <a href={`mailto:${site.email}`} className="text-link mt-8 inline-flex no-underline">
            Get in touch <ArrowRight size={16} aria-hidden />
          </a>

          <div className="meta mt-12 flex flex-wrap gap-6">
            <Link href={`mailto:${site.email}`} className="no-underline hover:opacity-70">
              {site.email}
            </Link>
            <Link
              href={site.social.github}
              className="no-underline hover:opacity-70"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
            <Link
              href={site.social.linkedin}
              className="no-underline hover:opacity-70"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Link>
            <Link
              href={site.social.resume}
              className="no-underline hover:opacity-70"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Resume
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
