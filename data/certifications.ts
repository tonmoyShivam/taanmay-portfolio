export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  url?: string;
  sample?: boolean;
};

export const certifications: Certification[] = [
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
    sample: true,
  },
  {
    id: "k8s",
    title: "Kubernetes Fundamentals",
    issuer: "Sample Organization",
    year: "2026",
    sample: true,
  },
  {
    id: "blockchain",
    title: "Blockchain Fundamentals",
    issuer: "Sample Organization",
    year: "2025",
    sample: true,
  },
];
