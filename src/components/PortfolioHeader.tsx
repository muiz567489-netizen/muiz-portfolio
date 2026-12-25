"use client";

import { useState } from "react";
import { FileDown, Menu, MessageSquare, Terminal, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function PortfolioHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function openChat() {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("open-portfolio-chat"));
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#f7f9fb]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#09111a]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f2937] text-sky-300 dark:bg-sky-500/20 dark:text-sky-300">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>Muhammad Muiz</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:text-slate-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/Muhammad-Muiz-Profile.pdf"
            download="Muhammad-Muiz-Profile.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileDown className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={openChat}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f2937] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#163a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <MessageSquare
              className="h-3.5 w-3.5 text-sky-300 dark:text-slate-900"
              aria-hidden="true"
            />
            <span>Ask AI Assistant</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 focus-visible:outline-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0f1b28]"
          aria-label="Mobile"
        >
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Muhammad-Muiz-Profile.pdf"
              download="Muhammad-Muiz-Profile.pdf"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <FileDown className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>Download Resume PDF</span>
            </a>
            <button
              type="button"
              onClick={openChat}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f2937] px-3.5 py-2.5 text-sm font-medium text-white dark:bg-sky-500 dark:text-slate-950"
            >
              <MessageSquare
                className="h-4 w-4 text-sky-300 dark:text-slate-900"
                aria-hidden="true"
              />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
