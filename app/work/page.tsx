import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsSection } from "@/components/sections/Projects";
import { FeaturedProject } from "@/components/sections/FeaturedProject";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Taanmay Shivam across blockchain, cloud, and machine learning.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="pt-24">
      <div className="section-pad mx-auto max-w-5xl mb-8">
        <Link href="/" className="text-link meta no-underline">
          <ArrowLeft size={14} aria-hidden /> Back home
        </Link>
        <h1 className="section-title mt-8">Work</h1>
        <p className="mt-4 max-w-xl text-secondary">
          Case studies and repositories from cloud and blockchain projects.
        </p>
      </div>
      <FeaturedProject />
      <ProjectsSection />
    </div>
  );
}
