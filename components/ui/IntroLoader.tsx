"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";

const INTRO_KEY = "intro-seen";

function subscribeNoop() {
  return () => {};
}

function shouldShowIntro(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return sessionStorage.getItem(INTRO_KEY) !== "1";
}

export function IntroLoader() {
  const show = useSyncExternalStore(subscribeNoop, shouldShowIntro, () => false);
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const greetings = site.greetings;

  useEffect(() => {
    if (!show) {
      document.documentElement.dataset.intro = "0";
      return;
    }
    document.documentElement.dataset.intro = "1";

    const rotate = window.setInterval(() => {
      setIndex((i) => (i + 1) % greetings.length);
    }, 280);

    const startExit = window.setTimeout(() => setExiting(true), 1550);
    const finish = window.setTimeout(() => {
      sessionStorage.setItem(INTRO_KEY, "1");
      document.documentElement.dataset.intro = "0";
      setDone(true);
    }, 2450);

    return () => {
      window.clearInterval(rotate);
      window.clearTimeout(startExit);
      window.clearTimeout(finish);
    };
  }, [greetings.length, show]);

  if (!show || done) return null;

  return (
    <div className={`intro-loader ${exiting ? "is-exiting" : ""}`} aria-hidden>
      <div className="loader-center font-display">
        <span className="loader-word" key={greetings[index]}>
          {greetings[index]}
        </span>
      </div>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="loader-wave"
        aria-hidden
      >
        <path d="M0,0 C360,120 1080,120 1440,0 L1440,0 L0,0 Z" />
      </svg>
    </div>
  );
}
