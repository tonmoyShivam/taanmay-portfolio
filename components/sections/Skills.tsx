import { skills } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function SkillsSection() {
  return (
    <section id="skills" className="section-pad section-y" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="skills-heading">Skills</SectionHeading>
          <div className="grid gap-12 md:grid-cols-2">
            {skills.map((cat) => (
              <div key={cat.title}>
                <h3 className="meta mb-4 uppercase tracking-wider">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="text-lg tracking-tight md:text-xl">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
