import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile, stats } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 lg:pt-14">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-primary">
            SOFTWARE DEVELOPER
          </p>

          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Hi, I&apos;m <span className="gradient-text">Manasa</span>
          </h1>

          <h2 className="mt-5 max-w-lg text-xl font-semibold leading-snug sm:text-2xl">
            Designing and building intuitive, user-centered web experiences.
          </h2>

          <p className="mt-4 max-w-md text-[15px] leading-7 text-muted">
            I&apos;m a Software Developer who blends design thinking with
            front-end and full stack engineering, turning ideas into polished,
            accessible, and high-performing products.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-button px-6 py-3 text-sm font-semibold text-button-foreground shadow-card transition hover:opacity-90 dark:bg-gradient-to-r dark:from-primary dark:to-accent"
            >
              View My Work
              <ArrowRight className="size-4" />
            </a>
            <a
              href="/resume.pdf"
              download="Manasa-Vakalapudi-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition hover:border-primary"
            >
              <Download className="size-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-7 flex items-center gap-5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-foreground transition hover:text-primary"
              >
                <Icon className="size-[22px]" />
              </a>
            ))}
          </div>

          <dl className="mt-8 flex max-w-md items-start justify-between gap-6 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-0.5 text-[11px] text-muted">{stat.label}</dt>
                <dd className="text-2xl font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[1/1.02] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-border">
            <Image
              src="/profilePhotoForPortfolio.png"
              alt="Portrait of Manasa Vakalapudi"
              fill
              priority
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent dark:from-black/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
