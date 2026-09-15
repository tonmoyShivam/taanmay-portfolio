export type Achievement = {
  id: string;
  number: string;
  title: string;
  detail: string;
  sample?: boolean;
};

export const achievements: Achievement[] = [
  {
    id: "a1",
    number: "01",
    title: "Hackathon Finalist",
    detail: "University / community hackathon · 2026",
    sample: true,
  },
  {
    id: "a2",
    number: "02",
    title: "Open Source Contributor",
    detail: "Blockchain & tooling repositories · ongoing",
    sample: true,
  },
  {
    id: "a3",
    number: "03",
    title: "Technical Competition",
    detail: "SRMIST / campus technical event · 2025",
    sample: true,
  },
];
