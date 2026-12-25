"use client";

import { useState } from "react";
import { Award, ChevronDown, ChevronUp, GraduationCap, MessageSquare } from "lucide-react";
import { PROFILE } from "@/data/profile";

type StatusFilter = "All" | "Certified" | "In Progress";

export function EducationSection() {
  const [filter, setFilter] = useState<StatusFilter>("All");
  const [expanded, setExpanded] = useState<string | null>(
    PROFILE.education[0].program
  );

  const items = PROFILE.education.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Certified") return item.status === "Certified";
    return item.status !== "Certified";
  });

  function askAiAbout(program: string) {
    window.dispatchEvent(
      new CustomEvent("open-portfolio-chat", {
        detail: {
          prompt: `Tell me more about Muhammad Muiz's ${program}.`,
        },
      })
    );
  }

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Education &amp; Training
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Academic foundation and structured technical programmes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter education status">
          {(["All", "Certified", "In Progress"] as StatusFilter[]).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  active
                    ? "bg-[#0f2937] text-white dark:bg-sky-500 dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {items.map((item) => {
          const isExpanded = expanded === item.program;
          return (
            <article
              key={item.program}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-[#0f1b28] dark:hover:border-slate-700"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex gap-4">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                    {item.status === "Certified" ? (
                      <Award className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                      {item.program}
                    </h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end">
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {item.period}
                  </span>
                  <span
                    className={`text-xs font-medium ${
                      item.status === "Certified"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-sky-700 dark:text-sky-400"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 pl-0 sm:pl-14">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded(isExpanded ? null : item.program)
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? "Hide details" : "Show details"}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.details}
                    </p>
                    <button
                      type="button"
                      onClick={() => askAiAbout(item.program)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20"
                    >
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                      <span>Ask AI about this programme</span>
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
