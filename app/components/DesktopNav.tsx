"use client";

import { useEffect, useState } from "react";
import { navItems } from "../data";

// Highlights the nav link of the section currently in view.
export default function DesktopNav() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={`relative py-1 text-[13px] font-medium transition-colors hover:text-primary ${
            active === item.href ? "text-foreground" : "text-muted"
          }`}
        >
          {item.label}
          {active === item.href && (
            <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary" />
          )}
        </a>
      ))}
    </nav>
  );
}
