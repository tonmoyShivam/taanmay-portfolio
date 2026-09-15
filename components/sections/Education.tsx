import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection() {
  return (
    <section id="education" className="section-pad section-y" aria-labelledby="education-heading">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading id="education-heading">Education</SectionHeading>
          <ul className="space-y-10">
            {education.map((item) => (
              <li key={item.institution}>
                <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                  {item.institution}
                </h3>
                <p className="mt-3 text-secondary">
                  {item.degree} | {item.location} | {item.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
