"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { navLinks } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="nav-icon">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M9.5 20v-6h5v6" />
    </svg>
  );
}

function AboutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="nav-icon">
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ExperienceIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="nav-icon">
      <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  );
}

function ProjectsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="nav-icon">
      <rect width="7" height="7" x="3" y="3" rx="1.5" />
      <rect width="7" height="7" x="14" y="3" rx="1.5" />
      <rect width="7" height="7" x="3" y="14" rx="1.5" />
      <rect width="7" height="7" x="14" y="14" rx="1.5" />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="nav-icon">
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

const icons: Record<string, () => ReactNode> = {
  home: HomeIcon,
  about: AboutIcon,
  experience: ExperienceIcon,
  projects: ProjectsIcon,
  contact: ContactIcon,
};

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const sync = () => setHash(window.location.hash.replace("#", ""));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["about", "experience", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setHash(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onHero = () => {
      if (window.scrollY < 120) setHash("");
    };
    window.addEventListener("scroll", onHero, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onHero);
    };
  }, [pathname]);

  const isActive = (id: string) => {
    if (pathname !== "/") {
      if (id === "about" && pathname.startsWith("/about")) return true;
      if (id === "projects" && pathname.startsWith("/work")) return true;
      return false;
    }
    if (!hash || hash === "hero") return id === "home";
    return hash === id;
  };

  const mainLinks = navLinks.filter((l) => l.id !== "contact");
  const contact = navLinks.find((l) => l.id === "contact");

  return (
    <>
      <nav className="bottom-nav" aria-label="Primary">
        <div className="bottom-nav-shell">
          {mainLinks.map((link) => {
            const Icon = icons[link.id];
            const active = isActive(link.id);
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-label={link.label}
                aria-current={active ? "page" : undefined}
                className={cn("nav-item", active && "is-active")}
              >
                {Icon ? <Icon /> : null}
                <span>{link.label}</span>
              </Link>
            );
          })}
          <span className="nav-divider" aria-hidden />
          <ThemeToggle />
          <span className="nav-divider" aria-hidden />
          {contact && (
            <Link
              href={contact.href}
              aria-label={contact.label}
              aria-current={isActive("contact") ? "page" : undefined}
              className={cn("nav-item", isActive("contact") && "is-active")}
            >
              <ContactIcon />
              <span>{contact.label}</span>
            </Link>
          )}
        </div>
      </nav>
      <div className="mobile-blur" aria-hidden />
    </>
  );
}
