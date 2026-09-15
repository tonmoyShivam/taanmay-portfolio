export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  technology: string[];
  implementation: string;
  results: string;
  future: string;
  resultsPlaceholder?: boolean;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  caseStudy: ProjectCaseStudy;
  showArchitecture?: boolean;
};

export const projects: Project[] = [
  {
    slug: "carbon-credit-trading",
    number: "01",
    title: "Carbon Credit Trading Platform",
    shortDescription:
      "A blockchain platform for transparent carbon credit issuance, ownership transfer, and trading with decentralized storage.",
    technologies: [
      "Solidity",
      "Ethereum",
      "Hyperledger",
      "React",
      "Node.js",
      "IPFS",
    ],
    github: "https://github.com/tonmoyShivam/Carbon-Credit-Trading",
    featured: true,
    showArchitecture: true,
    caseStudy: {
      overview:
        "A full-stack system for issuing, transferring, and trading carbon credits on-chain, with an off-chain dashboard and IPFS-backed metadata.",
      problem:
        "Carbon credit markets often lack transparent provenance and verifiable ownership history, making trust and auditability difficult.",
      solution:
        "Smart contracts handle issuance and transfers while a React/Node stack provides wallet auth, trading flows, and IPFS for decentralized document storage.",
      architecture:
        "Users interact through a React app and MetaMask. An API layer coordinates off-chain data while Ethereum/Hyperledger smart contracts settle ownership. IPFS stores metadata; cloud hosting serves the application layer.",
      technology: [
        "Solidity",
        "Ethereum",
        "Hyperledger Fabric",
        "React",
        "Node.js",
        "IPFS",
        "MetaMask",
      ],
      implementation:
        "Implemented contract logic for credit lifecycle events, wallet-connected UI flows, and IPFS pinning for supporting documents without putting sensitive payloads on-chain.",
      results:
        "[PLACEHOLDER] Prototype demonstrates end-to-end credit issuance, transfer, and dashboard visibility for sample accounts.",
      resultsPlaceholder: true,
      future:
        "Add marketplace matching, richer audit reporting, multi-network deployment, and formal verification of critical contract paths.",
    },
  },
  {
    slug: "blockchain-notary",
    number: "02",
    title: "Blockchain Notary",
    shortDescription:
      "Decentralized document notarization using cryptographic fingerprints without storing sensitive content on-chain.",
    technologies: ["Solidity", "Ethereum", "Web3", "SHA-256", "Smart Contracts"],
    github: "https://github.com/tonmoyShivam/Blockchain-Notary",
    caseStudy: {
      overview:
        "A digital notary that records document hashes on Ethereum so authenticity can be verified later without revealing file contents.",
      problem:
        "Traditional notarization is slow, centralized, and hard to verify across institutions.",
      solution:
        "Hash documents client-side, store only the fingerprint and timestamp on-chain, and expose a simple verification flow.",
      architecture:
        "Client hashes files with SHA-256, submits proofs via Web3, and readers verify against the immutable ledger.",
      technology: ["Solidity", "Ethereum", "Web3", "SHA-256"],
      implementation:
        "Built smart contracts for proof registration and a verification interface for checking previously notarized hashes.",
      results:
        "[PLACEHOLDER] Working demo for registering and verifying document fingerprints on a test network.",
      resultsPlaceholder: true,
      future:
        "Batch proofs, organization accounts, and optional encrypted off-chain storage integrations.",
    },
  },
  {
    slug: "certchain",
    number: "03",
    title: "CertChain — Credential Verification",
    shortDescription:
      "Tamper-proof academic credential verification through distributed ledger technology.",
    technologies: ["Blockchain", "Smart Contracts", "Credential Verification"],
    github:
      "https://github.com/tonmoyShivam/certchain-blockchain-credential-verification",
    caseStudy: {
      overview:
        "An academic credential system where issuers publish verifiable certificate records and employers can validate authenticity.",
      problem:
        "Fake or altered certificates are hard to catch when verification depends on slow, siloed institutional processes.",
      solution:
        "Issue credentials as on-chain records that can be independently verified without trusting a single database.",
      architecture:
        "Issuers write credential hashes/metadata via smart contracts; verifiers query the ledger through a lightweight application layer.",
      technology: ["Blockchain", "Smart Contracts", "Web3"],
      implementation:
        "Modeled issuer/verifier flows and verification queries against a blockchain-backed credential store.",
      results:
        "[PLACEHOLDER] Academic prototype for issuing and checking sample credentials.",
      resultsPlaceholder: true,
      future:
        "Issuer dashboards, QR verification, and privacy-preserving selective disclosure.",
    },
  },
  {
    slug: "lung-cancer-detector",
    number: "04",
    title: "Lung Cancer Detector",
    shortDescription:
      "Deep learning pipeline for multi-class lung cancer classification from histopathological images.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    caseStudy: {
      overview:
        "An end-to-end CNN pipeline for classifying lung cancer types from histopathological imagery with preprocessing and augmentation.",
      problem:
        "Manual review of histopathology slides is time-intensive and benefits from consistent decision support.",
      solution:
        "Train a multi-layer CNN with stratified splits, augmentation, and an automated preprocessing pipeline.",
      architecture:
        "Image ingestion → OpenCV preprocessing → CNN inference → class probabilities for clinical review workflows.",
      technology: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "NumPy", "Pandas"],
      implementation:
        "Built a 13-layer convolutional model with stratified splitting and data augmentation for multi-class classification.",
      results:
        "[PLACEHOLDER] Experimental model trained on academic datasets; metrics vary by split and should be treated as research results.",
      resultsPlaceholder: true,
      future:
        "Stronger evaluation protocols, explainability overlays, and deployment packaging for controlled research use.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return projects.find((p) => p.featured);
}
