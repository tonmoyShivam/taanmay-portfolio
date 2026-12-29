import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-pad section-y" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="experience-heading">Experience</SectionHeading>
        </Reveal>
        <ol className="relative border-l border-border pl-8">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <li className="relative mb-14 last:mb-0">
                <span
                  className="absolute -left-[2.15rem] top-1.5 h-2.5 w-2.5 rounded-full bg-fg"
                  aria-hidden
                />
                <p className="meta mb-3">{item.year}</p>
                <h3 className="text-xl font-medium tracking-tight md:text-2xl">{item.role}</h3>
                <p className="mt-1 text-secondary">{item.organization}</p>
                {item.sample && (
                  <p className="meta mt-2 uppercase tracking-wider">Sample / placeholder</p>
                )}
                {item.description && (
                  <p className="mt-4 max-w-2xl text-secondary">{item.description}</p>
                )}
                {item.technologies && (
                  <p className="meta mt-4">{item.technologies.join(" · ")}</p>
                )}
                {item.project && (
                  <Link href={item.project.href} className="text-link mt-5 no-underline">
                    View {item.project.title} <ArrowUpRight size={16} aria-hidden />
                  </Link>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
