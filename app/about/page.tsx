import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/About";
import { EducationSection } from "@/components/sections/Education";
import { ExperienceSection } from "@/components/sections/Experience";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Taanmay Shivam — Cloud Computing & Blockchain student at SRMIST building reliable distributed systems.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      <div className="section-pad mx-auto max-w-5xl">
        <Link href="/" className="text-link meta no-underline">
          <ArrowLeft size={14} aria-hidden /> Back home
        </Link>
      </div>
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
    </div>
  );
}
