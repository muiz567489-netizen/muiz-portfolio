"use client";

import { useMemo, useState } from "react";
import {
  Code2,
  Database,
  Layout,
  MessageSquare,
  Monitor,
  Network,
  Search,
  Server,
  Wrench,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  networking: Network,
  "it-support": Wrench,
  os: Monitor,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = ["All", ...PROFILE.skillGroups.map((g) => g.title)];

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROFILE.skillGroups
      .filter(
        (group) =>
          selectedCategory === "All" || group.title === selectedCategory
      )
      .map((group) => {
        if (!q) return group;
        const matchingSkills = group.skills.filter((s) =>
          s.toLowerCase().includes(q)
        );
        const groupMatches =
          group.title.toLowerCase().includes(q) ||
          group.description.toLowerCase().includes(q);
        if (groupMatches) return group;
        if (matchingSkills.length > 0) {
          return { ...group, skills: matchingSkills };
        }
        return null;
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [selectedCategory, query]);

  function askAiAbout(topic: string) {
    window.dispatchEvent(
      new CustomEvent("open-portfolio-chat", {
        detail: {
          prompt: `Tell me about Muhammad Muiz's experience and training in ${topic}.`,
        },
      })
    );
  }

  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-[#0f1b28]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Skills &amp; Competencies
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Filter by domain, search a capability, or click &ldquo;Ask AI&rdquo;
              on any group to explore details.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. CCNA, Hardware)..."
              aria-label="Search skills"
              className="w-full rounded-lg border border-slate-200 bg-[#f7f9fb] py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Skill categories"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  active
                    ? "bg-[#0f2937] text-white dark:bg-sky-500 dark:text-slate-950"
                    : "border border-slate-200 bg-[#f7f9fb] text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skill Cards */}
        {filteredGroups.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-[#f7f9fb] p-8 text-center dark:border-slate-700 dark:bg-slate-900/40">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No skills matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGroups.map((group) => {
              const Icon = SKILL_ICON_MAP[group.id] ?? Code2;
              return (
                <div
                  key={group.title}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#f7f9fb] p-6 transition-all hover:border-sky-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-sky-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f2937] text-sky-300 dark:bg-sky-500/15 dark:text-sky-300">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                          {group.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => askAiAbout(group.title)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-sky-700 opacity-90 transition-colors hover:bg-sky-100/80 dark:text-sky-300 dark:hover:bg-sky-500/15"
                        title={`Ask AI about ${group.title}`}
                      >
                        <MessageSquare className="h-3 w-3" aria-hidden="true" />
                        <span>Ask AI</span>
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      {group.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
