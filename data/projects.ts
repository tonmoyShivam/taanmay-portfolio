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
    github: "https://github.com/tonmoyShivam/FinalYear",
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
  {
    slug: "schemescout",
    number: "05",
    title: "SchemeScout",
    shortDescription:
      "A searchable website of central and state government schemes for Indian startups and small businesses.",
    technologies: ["Python", "JavaScript", "HTML", "CSS", "GitHub Actions"],
    github: "https://github.com/tonmoyShivam/SchemeScout",
    caseStudy: {
      overview:
        "A static website that brings startup and small-business schemes from official Indian government portals into one searchable place, with a tab for startup news.",
      problem:
        "Schemes are spread across central ministries and state departments, so founders have to search many portals to find what they can apply for.",
      solution:
        "A scraper collects each scheme's benefits, eligibility, application steps and official links, then tags it by what it offers, such as funding, loans, tax or incubation.",
      architecture:
        "Python scrapers write JSON data, which a plain HTML, CSS and JavaScript site reads with no build step. Scheduled GitHub Actions workflows refresh the data.",
      technology: ["Python", "Requests", "JavaScript", "HTML", "CSS", "GitHub Actions"],
      implementation:
        "Built the myScheme scraper, an RSS news collector and the search interface. The update stops without touching the data if a run returns under 60% of the previous schemes.",
      results:
        "The dataset holds 456 schemes, and scheduled workflows keep the schemes and news up to date.",
      future:
        "Publish the site on a public host and add more hand-checked national programmes.",
    },
  },
  {
    slug: "verityai",
    number: "06",
    title: "VerityAI — Model Provenance",
    shortDescription:
      "Blockchain-based provenance and integrity checks for AI models, using SHA-256 fingerprints recorded on-chain.",
    technologies: ["Solidity", "Hardhat", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    github: "https://github.com/tonmoyShivam/ChainProof-AI",
    caseStudy: {
      overview:
        "An academic MVP that registers AI model fingerprints on a local Ethereum-compatible chain, verifies files against those records and shows each model's provenance history.",
      problem:
        "A model file can be changed after release, and the person using it has no simple way to tell.",
      solution:
        "Store the SHA-256 fingerprint of each model version on-chain, then compare a file's hash with that record before the model is trusted.",
      architecture:
        "A React app calls a FastAPI backend, which uses Web3.py to reach a Solidity contract on Hardhat. PostgreSQL holds application data and model files stay off-chain.",
      technology: [
        "Solidity",
        "Hardhat",
        "Python",
        "FastAPI",
        "Web3.py",
        "PostgreSQL",
        "React",
        "TypeScript",
        "Docker",
      ],
      implementation:
        "Built the provenance contract, JWT-protected API, web interface and a demo classifier that refuses to predict when its model file fails verification.",
      results:
        "On a local Hardhat network, registering a model used 185,433 gas and registering a version used 212,948 gas.",
      future:
        "Shared rate limiting, stronger session handling, a formal threat model and a smart-contract audit.",
    },
  },
  {
    slug: "food-supply-chain",
    number: "07",
    title: "Food Supply Chain Traceability",
    shortDescription:
      "A Hyperledger Fabric ledger that tracks food batches from farm to store, with targeted recalls and public QR verification.",
    technologies: ["Hyperledger Fabric", "Node.js", "Express", "React", "Docker"],
    github: "https://github.com/tonmoyShivam/Hyperledger-Fabric-food-supply-chain",
    caseStudy: {
      overview:
        "An academic permissioned-ledger system that follows food batches through farm, processor, distributor and retail organizations, with a separate auditor.",
      problem:
        "When food is contaminated, separate records make it slow to trace a batch and decide which stores need a recall.",
      solution:
        "Each organization appends signed events to a shared ledger, and recalls are worked out only from the stores a batch actually reached.",
      architecture:
        "A React app calls an Express API, which uses the Fabric Gateway to submit transactions to chaincode on a five-organization network. CouchDB holds the world state.",
      technology: [
        "Hyperledger Fabric",
        "Node.js",
        "Express",
        "React",
        "Vite",
        "CouchDB",
        "Docker Compose",
        "JWT",
      ],
      implementation:
        "Wrote chaincode with organization-level role checks, hash-linked batch events, recall logic, an auditor integrity check and a public QR page for customers.",
      results:
        "Tests cover the full batch lifecycle: registration, handoffs, a rejected unauthorized event, contamination recall, audit and customer verification.",
      future:
        "Fabric CA enrollment, more peers and orderers, IoT sensor capture and cloud deployment.",
    },
  },
  {
    slug: "ticketdesk",
    number: "08",
    title: "TicketDesk",
    shortDescription:
      "An IT support ticket tracker with its AWS infrastructure written as code. Built for a three-person team proof of concept during an internship at Virtusa.",
    technologies: ["Python", "FastAPI", "AWS", "Terraform", "PostgreSQL", "Docker"],
    github: "https://github.com/tonmoyShivam/TicketDesk",
    caseStudy: {
      overview:
        "A team proof of concept from an internship at Virtusa, by Taanmay Shivam, Bishwadeep Ghosh and Asmit Srivastava: a support ticket app together with the AWS setup needed to run it.",
      problem:
        "Support requests need clear ownership and status, on infrastructure that can be rebuilt reliably and kept secure.",
      solution:
        "A role-based ticket app with a defined status workflow and file attachments, plus Terraform modules that create and remove the whole environment.",
      architecture:
        "Nginx and the FastAPI app run in Docker on EC2, with a private RDS PostgreSQL database. Attachments go to S3, which triggers a Lambda file check, and CloudWatch collects logs and alarms.",
      technology: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Terraform",
        "AWS EC2",
        "RDS",
        "S3",
        "Lambda",
        "CloudWatch",
        "GitHub Actions",
      ],
      implementation:
        "The project includes login with CSRF protection, ticket search and filters, attachment checks, least-privilege IAM roles and GitHub Actions deployment without stored AWS keys.",
      results:
        "The Terraform setup defines 51 resources by default, with automated tests for the app, the Lambda function and the infrastructure.",
      future:
        "HTTPS with a custom domain, email notifications and response-time tracking.",
    },
  },
  {
    slug: "job-bot",
    number: "09",
    title: "Job Bot",
    shortDescription:
      "A Python assistant that reads a resume, finds matching internships and entry-level jobs, scores them and helps apply.",
    technologies: ["Python", "Playwright", "SQLite", "TF-IDF", "Claude API"],
    github: "https://github.com/tonmoyShivam/job-bot",
    caseStudy: {
      overview:
        "A command-line tool that covers the job search from reading a resume to filling application forms and reporting on the outcome.",
      problem:
        "Entry-level job hunting means checking many boards and typing the same details into form after form.",
      solution:
        "Collect listings from several sources, filter out poor fits, score the rest from 0 to 100 and work through the best matches within daily limits.",
      architecture:
        "Resume parsing feeds a search, filter and scoring pipeline. Playwright handles forms, SQLite keeps the history, and reports are written as HTML and CSV.",
      technology: ["Python", "Playwright", "SQLite", "TF-IDF", "Claude API"],
      implementation:
        "Built one module per job source, skill and text-similarity scoring, a dry-run mode and form filling that skips a job when a required question can't be answered from the profile.",
      results:
        "A working command-line tool with search-only, dry-run and apply modes, plus a report of every job it handled.",
      future:
        "More public job feeds and automated tests for each source.",
    },
  },
  {
    slug: "self-pruning-neural-network",
    number: "10",
    title: "Self-Pruning Neural Network",
    shortDescription:
      "A PyTorch network that learns which of its own connections to remove while it trains.",
    technologies: ["Python", "PyTorch", "CIFAR-10"],
    github: "https://github.com/tonmoyShivam/self-pruning-neural-network",
    caseStudy: {
      overview:
        "An experiment in which every weight has a learnable gate, so the network can switch off connections it doesn't need during training.",
      problem:
        "Neural networks often carry more connections than they need, and pruning is usually a separate step after training.",
      solution:
        "Multiply each weight by a gate between 0 and 1, and add an L1 penalty that pushes unneeded gates towards zero.",
      architecture:
        "Three custom prunable linear layers classify CIFAR-10 images. The loss combines classification error with the sum of all gate values.",
      technology: ["Python", "PyTorch", "Torchvision", "Matplotlib"],
      implementation:
        "Wrote the custom PrunableLinear layer, the sparsity loss and the training and evaluation loops, then trained with three penalty strengths.",
      results:
        "The experiment compares accuracy and sparsity across the three penalty strengths.",
      future:
        "Apply the gates to convolutional layers and measure the effect on model size and speed.",
    },
  },
  {
    slug: "opportunity-pipeline",
    number: "11",
    title: "Opportunity Pipeline",
    shortDescription:
      "A Salesforce project that automates follow-up on sales opportunities and shows the open pipeline on a Lightning page.",
    technologies: ["Salesforce", "Apex", "Lightning Web Components", "SOQL"],
    github: "https://github.com/tonmoyShivam/Opportunity-Pipeline",
    caseStudy: {
      overview:
        "A small Salesforce DX project built on the standard Account, Opportunity and Task objects.",
      problem:
        "Won deals need prompt follow-up, and open opportunities are easy to forget once they stop moving.",
      solution:
        "Create a follow-up task when a deal is won, flag opportunities nobody has touched, and list the largest open ones for the team.",
      architecture:
        "A trigger hands off to an Apex handler class, a service class supplies the Lightning Web Component, and a scheduled batch job looks for stale opportunities.",
      technology: ["Apex", "SOQL", "Lightning Web Components", "Salesforce DX"],
      implementation:
        "Kept logic out of the trigger so it can be tested and handle bulk updates, and ran queries in user mode so sharing rules and field security apply.",
      results:
        "The code includes three Apex test classes, one of which covers a 200-record bulk update. They haven't been run against a live Salesforce org yet.",
      future:
        "Jest tests for the component and a workflow that validates deployments against a scratch org.",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return projects.find((p) => p.featured);
}
