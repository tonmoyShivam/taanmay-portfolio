import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-pad section-y" aria-labelledby="achievements-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="achievements-heading">Achievements</SectionHeading>
        <ol className="space-y-8">
          {achievements.map((a) => (
            <li key={a.id} className="grid gap-2 md:grid-cols-[80px_1fr]">
              <span className="meta">{a.number}</span>
              <div>
                <p className="text-lg font-medium tracking-tight md:text-xl">{a.title}</p>
                <p className="meta mt-1">
                  {a.detail}
                  {a.sample ? " · SAMPLE" : ""}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
