import { ArrowRight } from "lucide-react";
import { profile } from "../data";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Home">
          <span className="text-xl font-extrabold tracking-tight text-primary-strong dark:text-foreground">
            MV
          </span>
          <span className="hidden text-sm font-semibold sm:block">
            {profile.name}
          </span>
        </a>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden lg:inline-flex" />
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-primary-soft px-4 py-2 text-[13px] font-semibold text-primary-strong transition hover:brightness-95 sm:inline-flex dark:border dark:border-primary/30"
          >
            Let&apos;s Connect
            <ArrowRight className="size-3.5" />
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
