import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectRow({
  number,
  title,
  description,
  technologies,
  href,
  github,
}: {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  href: string;
  github?: string;
}) {
  return (
    <article className="group border-t border-border py-10 transition-colors duration-250 hover:bg-[var(--muted-surface)] md:py-14">
      <div className="section-pad mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-2xl">
          <p className="meta mb-4">{number}</p>
          <h3 className="project-title transition-transform duration-250 group-hover:translate-x-2">
            <Link href={href} className="no-underline">
              {title}
            </Link>
          </h3>
          <p className="mt-4 max-w-xl text-secondary">{description}</p>
          <p className="meta mt-5">{technologies.join(" · ")}</p>
          <div className="mt-6 flex flex-wrap gap-6">
            <Link href={href} className="text-link no-underline">
              View project{" "}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            {github && (
              <Link
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link no-underline"
              >
                GitHub <ArrowUpRight size={16} aria-hidden />
              </Link>
            )}
          </div>
        </div>
        <ArrowUpRight
          size={28}
          className="hidden shrink-0 text-secondary transition-transform duration-250 group-hover:translate-x-2 md:mt-10 md:block"
          aria-hidden
        />
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-y" aria-labelledby="projects-heading">
      <div className="section-pad mx-auto max-w-5xl">
        <Reveal>
          <h2 id="projects-heading" className="section-title mb-4 md:mb-8">
            Projects
          </h2>
          <p className="mb-6 max-w-xl text-secondary">
            Selected work across blockchain, cloud, and applied ML.
          </p>
        </Reveal>
      </div>
      <div className="border-b border-border">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.04}>
            <ProjectRow
              number={p.number}
              title={p.title}
              description={p.shortDescription}
              technologies={p.technologies}
              href={`/work/${p.slug}`}
              github={p.github}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
