export type ExperienceItem = {
  id: string;
  year: string;
  role: string;
  organization: string;
  description?: string;
  technologies?: string[];
  sample?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    id: "virtusa",
    year: "Sep 2026 – Dec 2026",
    role: "Technology Intern (Cloud)",
    organization: "Virtusa Consulting Services Pvt Ltd",
  },
  {
    id: "openx",
    year: "2025",
    role: "Software Engineering Technician (Cloud & AI)",
    organization: "OpenX — EdTech Platform",
    description:
      "Worked on a child-centric educational web platform: AI-driven adaptive learning features, security safeguards, Docker containerization, and deployment collaboration with cross-functional teams.",
    technologies: ["Python", "Docker", "Cloud", "Git", "Web"],
  },
];
