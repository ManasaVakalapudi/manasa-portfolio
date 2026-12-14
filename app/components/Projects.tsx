"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ChevronUp, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";

function ScreenshotThumb({
  src,
  alt,
  fit = "cover",
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
      className={
        fit === "contain"
          ? "object-contain bg-[#f3f7f7]"
          : "object-cover object-top"
      }
    />
  );
}

// Order matters: the first FEATURED_COUNT cards are shown by default, the rest
// appear under "View All Projects".
const FEATURED_COUNT = 3;

const projects: Project[] = [
  {
    title: "PerkPass",
    description:
      "Personal UI/UX case study. Explore the Figma design and click through the interactive prototype.",
    tags: ["Personal Project", "UI/UX Design", "Figma"],
    thumb: (
      <ScreenshotThumb
        src="/projects/perkpass-overview.png"
        alt="PerkPass project overview showing its design objective, target audience, and mobile-first scope"
        fit="contain"
      />
    ),
    links: [
      {
        label: "Design File",
        href: "https://www.figma.com/design/WlGOiM3mt66drX4s55wvCq/PerkPass---UI-UX-Case-Study?node-id=0-1&t=GbdOeVSwoxDFv2QJ-1&utm_source=chatgpt.com",
      },
      {
        label: "Interactive Prototype",
        href: "https://www.figma.com/proto/WlGOiM3mt66drX4s55wvCq/PerkPass---UI-UX-Case-Study?node-id=10-191&t=6yiCdZPdfDr9MREO-0&scaling=min-zoom&content-scaling=fixed&page-id=1:3&starting-point-node-id=10:191&utm_source=chatgpt.com",
      },
    ],
  },
  {
    title: "Movado",
    description:
      "Headless e-commerce platform built with Next.js and Salesforce Commerce Cloud.",
    tags: ["low-fidelity wireframes","Next.js", "SFCC", "Builder.io"],
    thumb: (
      <ScreenshotThumb src="/projects/movado.png" alt="Movado homepage" />
    ),
    href: "https://www.movado.com/us/en/home",
  },
  {
    title: "Movado Company Store",
    description: "Headless e-commerce platform using SFCC and Alokai.",
    tags: ["Next.js", "SFCC", "Alokai"],
    thumb: (
      <ScreenshotThumb
        src="/projects/movado-company-store.png"
        alt="Movado Company Store homepage"
      />
    ),
    href: "https://www.movadocompanystore.com/us/en/home",
  },
  {
    title: "AlDawaa Pharmacy",
    description:
      "Online pharmacy and health & beauty storefront for Al-Dawaa, with Arabic and English support.",
    tags: ["Figma", "React.js"],
    thumb: (
      <ScreenshotThumb
        src="/projects/al-dawaa.png"
        alt="Al-Dawaa pharmacy homepage"
      />
    ),
    href: "https://www.al-dawaa.com/en/",
  },
  {
    title: "LeapX Dashboard",
    description:
      "Cloud-based platform for collaborative HMI engineering across automotive OEMs, designers, translators, and testers.",
    tags: ["high-fidelity UI design", "React", "Node.js", "MongoDB", "Redis"],
    thumb: (
      <ScreenshotThumb
        src="/projects/leapx.png"
        alt="LeapX requirements specification screen"
      />
    ),
  },
  {
    title: "Smart Errand",
    description:
      "Task and errand management dashboard with progress tracking, task lists, and team chat.",
    tags: ["Next.js", "Express", "MongoDB"],
    thumb: (
      <ScreenshotThumb
        src="/projects/smart-errand.png"
        alt="Smart Errand task management dashboard"
      />
    ),
  },
  {
    title: "HMI Analytics",
    description:
      "Analytics dashboard with live KPIs, trend charts, and cost and downtime breakdowns.",
    tags: ["React", "Node.js", "MongoDB"],
    thumb: (
      <ScreenshotThumb
        src="/projects/hmi-analytics.png"
        alt="HMI Analytics dashboard"
      />
    ),
  },
  {
    title: "My Portfolio",
    description: "Personal portfolio with light and dark themes.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    thumb: (
      <ScreenshotThumb
        src="/projects/portfolio.png"
        alt="Manasa Vakalapudi portfolio homepage"
      />
    ),
  },
];

type Project = {
  title: string;
  description: string;
  tags: string[];
  thumb: ReactNode;
  href?: string;
  links?: { label: string; href: string }[];
};

function ProjectCard({ project, reveal }: { project: Project; reveal?: boolean }) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition hover:-translate-y-1 hover:border-primary ${
        reveal ? "motion-safe:animate-fade-up" : ""
      }`}
    >
      <div className="relative h-36">{project.thumb}</div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold">{project.title}</h3>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} in a new tab`}
              className="shrink-0 text-muted transition hover:text-primary"
            >
              <ExternalLink className="size-4" />
            </a>
          ) : !project.links?.length ? (
            <ExternalLink
              aria-hidden
              className="size-4 shrink-0 text-muted/50"
            />
          ) : null}
        </div>
        <p className="mt-1 text-xs text-muted">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md bg-primary-soft px-2 py-1 text-[10px] font-medium text-primary-strong"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {project.links && (
          <div className="mt-3 flex flex-wrap gap-2">
            {project.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[10px] font-semibold text-primary-strong transition hover:bg-primary-soft"
              >
                {label}
                <ExternalLink aria-hidden className="size-3" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const toggle = () => {
    if (showAll) {
      document.getElementById("projects")?.scrollIntoView({ block: "start" });
    }
    setShowAll((value) => !value);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading title={showAll ? "All Projects" : "Featured Projects"} />
        <button
          type="button"
          onClick={toggle}
          aria-expanded={showAll}
          aria-controls="project-grid"
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-primary-strong hover:underline"
        >
          {showAll ? "Show Less" : "View All Projects"}
          {showAll ? (
            <ChevronUp className="size-3.5" />
          ) : (
            <ArrowRight className="size-3.5" />
          )}
        </button>
      </div>

      <div id="project-grid" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(showAll ? projects : projects.slice(0, FEATURED_COUNT)).map(
          (project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              reveal={index >= FEATURED_COUNT}
            />
          ),
        )}
      </div>
    </section>
  );
}
