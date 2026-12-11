"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { navItems } from "../data";
import ThemeToggle from "./ThemeToggle";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-primary-soft"
      >
        <Menu className="size-5" />
      </button>

      {/* Portaled: the header's backdrop-blur would otherwise trap `fixed` inside it. */}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold">MV</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-primary-soft"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-semibold"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto flex items-center justify-between pb-6">
              <ThemeToggle className="border border-border" />
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary-soft px-5 py-2.5 text-sm font-semibold text-primary-strong"
              >
                Let&apos;s Connect →
              </a>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
