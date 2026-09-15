export type SkillCategory = {
  title: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    title: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "SQL", "Solidity"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "Linux", "Git", "GitHub", "CI/CD", "Jenkins"],
  },
  {
    title: "Blockchain",
    items: [
      "Ethereum",
      "Smart Contracts",
      "Solidity",
      "Web3",
      "Hyperledger Fabric",
      "IPFS",
      "Distributed Ledger Technology",
    ],
  },
  {
    title: "Development",
    items: ["React", "Next.js", "Node.js", "REST APIs", "MongoDB", "MySQL", "TensorFlow"],
  },
];
