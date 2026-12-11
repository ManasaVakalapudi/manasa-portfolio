"use client";

import { useId, useState } from "react";
import {
  ArrowRight,
  ChevronUp,
  FlaskConical,
  Gauge,
  Layers,
  Server,
  ShoppingCart,
  Users,
} from "lucide-react";

const highlights = [
  {
    Icon: Layers,
    title: "Component-driven UI",
    text: "Reusable React and Next.js components, translating Figma designs into responsive, pixel-accurate interfaces that stay consistent with the design system.",
  },
  {
    Icon: Gauge,
    title: "Performance & SEO",
    text: "Core Web Vitals and LCP tuning, lazy loading, caching, and image optimization, plus dynamic metadata, canonical URLs, Open Graph, and sitemap/robots setup.",
  },
  {
    Icon: Server,
    title: "Backend & Security",
    text: "RESTful microservices with Node.js, Express.js, and MongoDB, secured with JWT authentication, role-based access control, and Redis caching.",
  },
  {
    Icon: ShoppingCart,
    title: "Headless Commerce & CMS",
    text: "Storefronts on Salesforce Commerce Cloud and Alokai, configurable pages with Builder.io, and analytics and consent integrations with GTM, dataLayer, and OneTrust.",
  },
  {
    Icon: FlaskConical,
    title: "Quality & Testing",
    text: "Unit and integration testing with Jest, Mocha, Chai, Sinon, and Istanbul, with code quality tracked in SonarCloud and APIs documented in Swagger and Postman.",
  },
  {
    Icon: Users,
    title: "Collaboration",
    text: "Delivering end-to-end features and debugging production issues alongside development, QA, product, and business teams.",
  },
];

const skillGroups = [
  {
    label: "Design & UX",
    items: [
      "Figma",
      "User Research",
      "User Flows",
      "Wireframing",
      "Interaction Design",
      "Prototyping",
      "Visual Design",
      "Responsive Design",
      "Mobile-First Design",
      "WCAG Accessibility",
      "Design Systems",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
    ],
  },
  { label: "State Management", items: ["Redux", "Context API", "React Query"] },
  {
    label: "Performance & SEO",
    items: [
      "Core Web Vitals",
      "LCP Optimization",
      "SEO",
      "Lazy Loading",
      "Caching",
      "Image Optimization",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"],
  },
  {
    label: "CMS & Integrations",
    items: ["Builder.io", "REST APIs", "Third-party APIs"],
  },
  {
    label: "Tools",
    items: ["Redis", "Git", "GitHub", "Swagger", "Postman", "SonarCloud"],
  },
  {
    label: "Testing",
    items: ["Jest", "Mocha", "Chai", "Sinon", "Istanbul"],
  },
];

export default function AboutMore() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary-soft px-5 py-2.5 text-sm font-semibold text-primary-strong transition hover:brightness-95 dark:border dark:border-primary/40"
      >
        {open ? "Show Less" : "More About Me"}
        {open ? (
          <ChevronUp className="size-4" />
        ) : (
          <ArrowRight className="size-4" />
        )}
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div inert={!open} className="overflow-hidden">
          <div className="pt-10">
            <p className="leading-7 text-muted">
              My work is frontend-first, backed by solid backend experience. At
              Bosch I&apos;ve built a headless e-commerce storefront for
              Movado, LeapX, a collaborative HMI engineering platform built on
              microservices with secure authentication and caching, and an HMI
              analytics dashboard that turns vehicle data into clear
              visualizations. I enjoy owning features end to end, from the
              interface a user touches to the API behind it.
            </p>

            <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.15em] text-primary">
              What I bring
            </h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {highlights.map(({ Icon, title, text }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-card"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary-strong">
                    <Icon className="size-[18px]" />
                  </span>
                  <h4 className="mt-4 text-sm font-bold">{title}</h4>
                  <p className="mt-2 text-xs leading-6 text-muted">{text}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.15em] text-primary">
              Key skills
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => (
                <li
                  key={group.label}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-card"
                >
                  <h4 className="text-xs font-bold text-primary-strong">
                    {group.label}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-medium text-primary-strong"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
