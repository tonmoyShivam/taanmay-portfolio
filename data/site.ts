export const site = {
  name: "Taanmay Shivam",
  firstName: "Taanmay",
  shortName: "TS",
  role: "Cloud Computing · Blockchain",
  roleFull: "Cloud Computing & Blockchain Developer",
  education: "Master of Technology: Cloud Computing And Blockchain",
  university: "SRM Institute of Science And Technology",
  graduation: "2025–2027",
  location: "Chennai, India",
  email: "tonmoyshivam10@gmail.com",
  available: true,
  availableLabel: "Available for work",
  tagline: "Building scalable cloud apps and decentralized systems.",
  taglineParts: {
    before: "I build scalable ",
    bold: "cloud",
    after: " apps and decentralized systems that solve real problems.",
  },
  positioning:
    "I build scalable cloud applications, decentralized systems, and software that solve real-world problems.",
  greetings: ["Hello", "नमस्ते", "নমস্কাৰ", "Hola", "Bonjour", "こんにちは"],
  profileImage: "/images/profile-2.jpg",
  social: {
    github: "https://github.com/tonmoyShivam",
    linkedin: "https://www.linkedin.com/in/tonmoy-shivam-9b4447216/",
    email: "mailto:tonmoyshivam10@gmail.com",
    resume: "/resume.pdf",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://taanmay-portfolio.vercel.app",
} as const;

export const navLinks = [
  { href: "/", label: "Home", id: "home" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#contact", label: "Contact", id: "contact" },
] as const;
