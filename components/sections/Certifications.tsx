import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-pad section-y" aria-labelledby="certs-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="certs-heading">Certifications</SectionHeading>
        <ul className="divide-y divide-border border-y border-border">
          {certifications.map((c) => (
            <li key={c.id} className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between">
              <div>
                <p className="text-lg font-medium tracking-tight md:text-xl">{c.title}</p>
                <p className="meta mt-1">
                  {c.issuer} · {c.year}
                  {c.sample ? " · SAMPLE" : ""}
                </p>
              </div>
              {c.url ? (
                <Link
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link meta no-underline"
                >
                  View credential <ArrowUpRight size={14} aria-hidden />
                </Link>
              ) : (
                <span className="meta">View credential → [editable]</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
