import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProject } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedProject() {
  const project = getFeaturedProject();
  if (!project) return null;

  const blocks = [
    { label: "Problem", body: project.caseStudy.problem },
    { label: "Solution", body: project.caseStudy.solution },
    { label: "Architecture", body: project.caseStudy.architecture },
    {
      label: "Technology",
      body: project.caseStudy.technology.join(" · "),
    },
    {
      label: "Results",
      body: project.caseStudy.results,
      placeholder: project.caseStudy.resultsPlaceholder,
    },
    { label: "Future", body: project.caseStudy.future },
  ];

  return (
    <section id="featured" className="section-pad section-y border-y border-border" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="meta mb-4 uppercase tracking-[0.18em]">Featured</p>
          <h2 id="featured-heading" className="section-title max-w-3xl">
            {project.title}
          </h2>
          <p className="mt-6 max-w-2xl text-secondary">{project.shortDescription}</p>
        </Reveal>

        <div className="mt-14 space-y-12">
          {blocks.map((b, i) => (
            <Reveal key={b.label} delay={i * 0.04}>
              <div className="grid gap-3 md:grid-cols-[140px_1fr]">
                <p className="meta">
                  {String(i + 1).padStart(2, "0")} — {b.label}
                </p>
                <div>
                  <p className="max-w-2xl text-secondary">{b.body}</p>
                  {"placeholder" in b && b.placeholder && (
                    <p className="meta mt-2 uppercase tracking-wider">Placeholder result</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {project.showArchitecture && (
          <Reveal>
            <ArchitectureDiagram />
          </Reveal>
        )}

        <Reveal>
          <div className="mt-10 flex flex-wrap gap-6">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link no-underline"
              >
                GitHub <ArrowUpRight size={16} aria-hidden />
              </Link>
            )}
            {project.live ? (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link no-underline"
              >
                Live Demo <ArrowUpRight size={16} aria-hidden />
              </Link>
            ) : (
              <span className="meta">Live Demo — [PLACEHOLDER]</span>
            )}
            <Link href={`/work/${project.slug}`} className="text-link no-underline">
              Full case study <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
