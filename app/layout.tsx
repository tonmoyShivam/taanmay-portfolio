import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { IntroLoader } from "@/components/ui/IntroLoader";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const title = "Taanmay Shivam — Cloud & Blockchain Developer";
const description =
  "Portfolio of Taanmay Shivam — Cloud Computing & Blockchain developer at SRMIST. Building scalable cloud applications and decentralized systems.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s · Taanmay Shivam",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: site.profileImage,
        width: 800,
        height: 800,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [site.profileImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: [site.firstName, site.shortName],
  url: site.url,
  email: site.email,
  image: `${site.url}${site.profileImage}`,
  jobTitle: site.roleFull,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "SRM Institute of Science And Technology",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Assam Science And Technology University",
    },
  ],
  sameAs: [site.social.github, site.social.linkedin],
};

const themeInitScript = `
(function(){
  try {
    var root = document.documentElement;
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    if (theme !== 'light' && theme !== 'dark') theme = 'light';
    var values = theme === 'light'
      ? { bg:'#f9f8f6', text:'#010101', secondary:'rgb(1 1 1 / 0.52)', border:'rgb(1 1 1 / 0.1)' }
      : { bg:'#010101', text:'#f9f8f6', secondary:'rgb(249 248 246 / 0.5)', border:'rgb(249 248 246 / 0.1)' };
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    root.style.setProperty('--bg', values.bg);
    root.style.setProperty('--text', values.text);
    root.style.setProperty('--secondary', values.secondary);
    root.style.setProperty('--border', values.border);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = sessionStorage.getItem('intro-seen') === '1';
    root.dataset.intro = (!reduce && !seen) ? '1' : '0';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-bg text-fg antialiased">
        <ThemeProvider>
          <IntroLoader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
