import Image from "next/image";
import { aboutCopy } from "@/data/about";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="about" className="about-screen" aria-labelledby="about-heading">
      <Reveal className="about-inner">
        <div className="about-avatar-wrap">
          <div className="about-avatar">
            <Image
              src={site.profileImage}
              alt="Taanmay Shivam"
              width={800}
              height={800}
              sizes="(max-width: 768px) 28vw, 144px"
              className="about-avatar-img"
              priority
            />
          </div>
        </div>

        <h2 id="about-heading" className="sr-only">
          About
        </h2>
        <div className={`about-copy ${compact ? "is-compact" : ""}`}>
          <p className="about-intro font-display">{aboutCopy.intro}</p>
          {aboutCopy.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
