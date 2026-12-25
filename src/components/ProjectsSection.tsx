"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  MessageSquare,
  X,
} from "lucide-react";
import { PROFILE, type ProjectItem } from "@/data/profile";

type CategoryFilter = "All" | ProjectItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "AI & Automation",
  "Full-Stack Web",
  "IT & Networking",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const projects: readonly ProjectItem[] = PROFILE.projects;
  const filteredProjects = projects.filter((project) =>
    activeCategory === "All" ? true : project.category === activeCategory
  );

  function askAiAboutProject(project: ProjectItem) {
    setSelectedProject(null);
    window.dispatchEvent(
      new CustomEvent("open-portfolio-chat", {
        detail: {
          prompt: `Tell me about Muhammad Muiz's work on ${project.title} and how it relates to his IT & development skills.`,
        },
      })
    );
  }

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Featured Projects &amp; Labs
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Practical applications, database integrations, and hands-on IT &amp;
            networking coursework. Click any card to inspect details.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Project categories"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  active
                    ? "bg-[#0f2937] text-white dark:bg-sky-500 dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No projects found in this category.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0f1b28] dark:hover:border-sky-700"
            >
              {/* Visual Preview Banner */}
              <div
                className={`relative border-b border-slate-200/80 bg-gradient-to-br ${project.previewAccent} p-5 dark:border-slate-800`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs dark:bg-slate-900/90 dark:text-slate-200">
                    <Layers className="h-3 w-3 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {project.status}
                  </span>
                </div>

                {/* Mini UI Wireframe Preview */}
                <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/85 p-3 backdrop-blur-xs dark:border-slate-700/70 dark:bg-slate-900/80">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span className="ml-2 h-2 w-20 rounded-full bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    <div className="h-6 rounded bg-slate-100 dark:bg-slate-800" />
                    <div className="h-6 rounded bg-sky-100/80 dark:bg-sky-900/40" />
                    <div className="h-6 rounded bg-slate-100 dark:bg-slate-800" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1 rounded-md bg-[#0f2937] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#163a4d] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0f1b28]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                  {selectedProject.category} · {selectedProject.status}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-xl font-bold text-slate-950 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedProject.summary}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Key Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => askAiAboutProject(selectedProject)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2937] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163a4d] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ask AI About This</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
