import { ArrowRight, ArrowUp, Mail } from "lucide-react";
import { navItems, profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";

const contacts = [
  { label: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: profile.linkedinLabel, href: profile.linkedin, Icon: LinkedinIcon },
  { label: profile.githubLabel, href: profile.github, Icon: GithubIcon },
];

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative mt-8 overflow-hidden border-t border-border bg-gradient-to-br from-primary-soft/70 via-background to-primary-soft/40"
    >
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr_auto]">
          <div>
            <h2 className="text-2xl font-bold">
              Let&apos;s build something great together!
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              I&apos;m always open to discussing new opportunities, interesting
              projects, or just having a tech chat!
            </p>
          </div>

          <ul className="space-y-3 text-sm">
            {contacts.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-primary"
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-button px-6 py-3 text-sm font-semibold text-button-foreground shadow-card transition hover:opacity-90 md:justify-self-end dark:bg-gradient-to-r dark:from-primary dark:to-accent"
          >
            Let&apos;s Connect
            <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border py-6 text-xs text-muted md:flex-row md:items-center">
          <p>© 2024 Manasa Vakalapudi. All rights reserved.</p>

          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-primary">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="font-script text-xl text-foreground">Keep building ♡</p>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary"
            >
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
