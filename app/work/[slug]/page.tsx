import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sections = [
    { n: "01", title: "Overview", body: project.caseStudy.overview },
    { n: "02", title: "Problem", body: project.caseStudy.problem },
    { n: "03", title: "Solution", body: project.caseStudy.solution },
    { n: "04", title: "Architecture", body: project.caseStudy.architecture },
    {
      n: "05",
      title: "Technology",
      body: project.caseStudy.technology.join(" · "),
    },
    { n: "06", title: "Implementation", body: project.caseStudy.implementation },
    {
      n: "07",
      title: "Results",
      body: project.caseStudy.results,
      placeholder: project.caseStudy.resultsPlaceholder,
    },
    { n: "08", title: "Future Improvements", body: project.caseStudy.future },
  ];

  return (
    <article className="section-pad section-y pt-28">
      <div className="mx-auto max-w-3xl">
        <Link href="/work" className="text-link meta no-underline">
          <ArrowLeft size={14} aria-hidden /> Back to work
        </Link>

        <p className="meta mt-10">{project.number}</p>
        <h1 className="section-title mt-3">{project.title}</h1>
        <p className="mt-6 text-secondary">{project.shortDescription}</p>
        <p className="meta mt-4">{project.technologies.join(" · ")}</p>

        <div className="mt-16 space-y-14">
          {sections.map((s) => (
            <section key={s.n} aria-labelledby={`sec-${s.n}`}>
              <h2 id={`sec-${s.n}`} className="meta mb-3 uppercase tracking-wider">
                {s.n} — {s.title}
              </h2>
              <p className="text-lg text-secondary md:text-xl">{s.body}</p>
              {"placeholder" in s && s.placeholder && (
                <p className="meta mt-2 uppercase tracking-wider">Placeholder</p>
              )}
            </section>
          ))}
        </div>

        {project.showArchitecture && <ArchitectureDiagram />}

        <div className="mt-14 flex flex-wrap gap-6 border-t border-border pt-10">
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
        </div>
      </div>
    </article>
  );
}
