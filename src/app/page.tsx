import {
  ArrowDownRight,
  ExternalLink,
  FileDown,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ChatWidget } from "@/components/ChatWidget";
import { OpenChatHeroButton } from "@/components/OpenChatHeroButton";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactForm } from "@/components/ContactForm";
import { ScrollUtilities } from "@/components/ScrollUtilities";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <ScrollUtilities />
      <PortfolioHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-tech-grid border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-[#0b1520]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to Entry-Level IT Support &amp; Help Desk Roles
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
                {PROFILE.name}
              </h1>

              <p className="mt-4 text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-200">
                {PROFILE.headline}
              </p>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.careerGoal}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f2937] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>View Projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-sky-300 dark:text-slate-900"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <Mail
                    className="h-4 w-4 text-sky-600 dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <span>Contact Me</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/Muhammad-Muiz-Profile.pdf"
                  download="Muhammad-Muiz-Profile.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  <FileDown
                    className="h-4 w-4 text-sky-600 dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <span>Resume</span>
                </a>

                <OpenChatHeroButton />
              </div>
            </div>

            {/* Technical Dossier Card */}
            <aside className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0f2937] text-white shadow-xl dark:border-slate-700/80 dark:bg-[#0f1f2e]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                  <span className="font-mono text-xs text-sky-300">
                    candidate_profile.json
                  </span>
                  <ShieldCheck
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-4 p-5 text-sm">
                  <div className="border-b border-white/10 pb-3.5">
                    <p className="text-xs font-medium text-slate-400">
                      Degree Program
                    </p>
                    <p className="mt-1 font-semibold text-white">
                      BS Information Technology
                    </p>
                    <p className="text-xs text-slate-300">
                      Sindh Madressatul Islam University (SMIU) · Feb 2023 – Mar
                      2027
                    </p>
                  </div>

                  <div className="border-b border-white/10 pb-3.5">
                    <p className="text-xs font-medium text-slate-400">
                      Certification
                    </p>
                    <p className="mt-1 font-semibold text-white">
                      IT Support Engineer (6-Month Programme)
                    </p>
                    <p className="text-xs text-slate-300">
                      Saylani IT Training Programme
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Active Learning Tracks
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-md bg-sky-500/20 px-2.5 py-1 font-mono text-xs text-sky-200">
                        CCNA (Networking)
                      </span>
                      <span className="rounded-md bg-sky-500/20 px-2.5 py-1 font-mono text-xs text-sky-200">
                        Vibe Engineering with AI Agent
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* About / Summary Section */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                About Me
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Education, technical interests, and IT Support career focus.
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {PROFILE.summary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PROFILE.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-[#0f1b28] dark:hover:border-sky-700"
                >
                  <div>
                    <span className="inline-block rounded-md bg-sky-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                      {item.label}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Skills & Competencies Section */}
        <SkillsSection />

        {/* Featured Projects Section */}
        <ProjectsSection />

        {/* Interactive Education & Training Section */}
        <EducationSection />

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800 dark:bg-[#0f1b28]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Direct Contact Info */}
              <div className="rounded-2xl border border-slate-200 bg-[#f7f9fb] p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  Get in Touch
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {PROFILE.careerGoal}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f2937] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Mail
                      className="h-4 w-4 text-sky-300 dark:text-slate-900"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.email}</span>
                  </a>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    <CopyEmailButton email={PROFILE.email} />

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <span>LinkedIn Profile</span>
                      <ExternalLink
                        className="h-4 w-4 text-slate-500 dark:text-slate-400"
                        aria-hidden="true"
                      />
                    </a>

                    <a
                      href="/Muhammad-Muiz-Profile.pdf"
                      download="Muhammad-Muiz-Profile.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <FileDown
                        className="h-4 w-4 text-sky-600 dark:text-sky-400"
                        aria-hidden="true"
                      />
                      <span>Resume PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Supabase-backed Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-[#f7f9fb] py-8 dark:border-slate-800 dark:bg-[#09111a]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              {PROFILE.name} · {PROFILE.location}
            </p>
            <p className="mt-0.5">
              IT Support · Networking (CCNA) · Cybersecurity · Full-Stack Web
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-4" aria-label="Footer">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white">
              About
            </a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white">
              Skills
            </a>
            <a href="#projects" className="hover:text-slate-900 dark:hover:text-white">
              Projects
            </a>
            <a href="#education" className="hover:text-slate-900 dark:hover:text-white">
              Education
            </a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}
