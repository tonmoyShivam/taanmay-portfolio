export type ExperienceItem = {
  id: string;
  year: string;
  role: string;
  organization: string;
  description?: string;
  technologies?: string[];
  project?: { title: string; href: string };
  sample?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    id: "virtusa",
    year: "Sep 2026 – Dec 2026",
    role: "Technology Intern (Cloud)",
    organization: "Virtusa Consulting Services Pvt Ltd",
    description:
      "Built TicketDesk for a three-person team proof of concept in cloud and DevOps: an IT support ticket app with its AWS infrastructure written in Terraform and deployment automated through GitHub Actions.",
    technologies: ["AWS", "Terraform", "Docker", "Python", "FastAPI", "PostgreSQL", "GitHub Actions"],
    project: { title: "TicketDesk", href: "/work/ticketdesk" },
  },
  {
    id: "gyanx",
    year: "Jun 2026 – Aug 2026",
    role: "Software Engineering Technician (Cloud & AI)",
    organization: "GyanX — EdTech Platform",
    description:
      "Worked on a child-centric educational web platform: AI-driven adaptive learning features, security safeguards, Docker containerization, and deployment collaboration with cross-functional teams.",
    technologies: ["Python", "Docker", "Cloud", "Git", "Web"],
  },
];
