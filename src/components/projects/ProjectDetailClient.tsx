"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { getProjectBySlug, getAllProjects } from "@/data/projects";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  slug: string;
};

export function ProjectDetailClient({ slug }: Props) {
  const { language } = useLanguage();
  const project = getProjectBySlug(slug, language);

  if (!project) notFound();

  const allProjects = getAllProjects(language);
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  return (
    <div className="min-h-dvh bg-background">
      {/* Hero Header */}
      <div className="bg-background-subtle border-b border-border">
        <div className="section-container pt-28 sm:pt-32 pb-16 sm:pb-20">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-foreground-subtle hover:text-foreground transition-colors duration-200 mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {language === "id" ? "Semua proyek" : "All projects"}
          </Link>

          <AnimateOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-6">
              <div>
                <p className="mono-label mb-4">
                  {project.category}
                </p>
                <h1 className="text-[clamp(2.5rem,6.5vw,5.2rem)] font-semibold uppercase tracking-tight leading-none text-foreground mb-4">
                  {project.title}
                </h1>
                <p className="text-foreground-muted text-sm font-mono tracking-[0.08em]">
                  {project.role}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-3 shrink-0">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-strong text-foreground-muted font-mono text-[0.62rem] tracking-[0.12em] uppercase hover:text-foreground hover:border-foreground transition-colors duration-200"
                    aria-label="View source on GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-ink font-mono text-[0.62rem] tracking-[0.12em] uppercase hover:bg-transparent hover:text-foreground border border-foreground transition-colors duration-200"
                    aria-label="View live demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Content */}
      <div className="section-container py-16 sm:py-20">
        <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="flex flex-col gap-14">

            {/* Screenshots */}
            {project.images.length > 0 && (
              <AnimateOnScroll>
                <section aria-labelledby="screenshots-heading">
                  <p className="mono-label mb-4">
                    {language === "id" ? "Tangkapan Layar" : "Screenshots"}
                  </p>
                  <h2 id="screenshots-heading" className="sr-only">
                    {language === "id" ? "Galeri Tangkapan Layar Proyek" : "Project Screenshot Gallery"}
                  </h2>
                  <div className="grid gap-4">
                    {project.images.map((src, index) => (
                      <div
                        key={src}
                        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-surface"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </AnimateOnScroll>
            )}

            {/* Overview */}
            <AnimateOnScroll>
              <section aria-labelledby="overview-heading">
                <p className="mono-label mb-4">
                  {language === "id" ? "01 — Ringkasan" : "01 — Overview"}
                </p>
                <h2 id="overview-heading" className="sr-only">
                  {language === "id" ? "Ringkasan Proyek" : "Project Overview"}
                </h2>
                <p className="text-foreground-muted text-base sm:text-lg leading-relaxed text-justify">
                  {project.description}
                </p>
              </section>
            </AnimateOnScroll>

            {/* Problem */}
            <AnimateOnScroll delay={80}>
              <section aria-labelledby="problem-heading">
                <p className="mono-label mb-4">
                  {language === "id" ? "02 — Masalah" : "02 — Problem"}
                </p>
                <h2 id="problem-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                  {language === "id" ? "Tantangan" : "The Challenge"}
                </h2>
                <p className="text-foreground-muted text-base leading-relaxed text-justify">
                  {project.problem}
                </p>
              </section>
            </AnimateOnScroll>

            {/* Solution */}
            <AnimateOnScroll delay={80}>
              <section aria-labelledby="solution-heading">
                <p className="mono-label mb-4">
                  {language === "id" ? "03 — Solusi" : "03 — Solution"}
                </p>
                <h2 id="solution-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                  {language === "id" ? "Pendekatan Rekayasa" : "Engineering Approach"}
                </h2>
                <p className="text-foreground-muted text-base leading-relaxed text-justify">
                  {project.solution}
                </p>
              </section>
            </AnimateOnScroll>

            {/* Features */}
            {project.features.length > 0 && (
              <AnimateOnScroll delay={80}>
                <section aria-labelledby="features-heading">
                  <p className="mono-label mb-4">
                    {language === "id" ? "04 — Fitur Utama" : "04 — Deliverables"}
                  </p>
                  <h2 id="features-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                    {language === "id" ? "Fitur & Fungsionalitas" : "Key Features"}
                  </h2>
                  <ul className="grid sm:grid-cols-2 gap-3" role="list">
                    {project.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 p-4 rounded-xl border border-white/[0.06] bg-surface text-sm text-foreground-muted"
                      >
                        <span className="text-foreground-subtle shrink-0 mt-0.5 text-xs" aria-hidden="true">
                          ✦
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </AnimateOnScroll>
            )}

            {/* Development Process */}
            {project.developmentProcess && project.developmentProcess.length > 0 && (
              <AnimateOnScroll delay={80}>
                <section aria-labelledby="process-heading">
                  <p className="mono-label mb-4">
                    {language === "id" ? "05 — Alur Rekayasa" : "05 — Engineering Process"}
                  </p>
                  <h2 id="process-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                    {language === "id" ? "Alur Pengembangan" : "Development Workflow"}
                  </h2>
                  <ol className="flex flex-col gap-3" role="list">
                    {project.developmentProcess.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-surface text-sm text-foreground-muted"
                      >
                        <span className="font-mono text-xs text-foreground-subtle shrink-0 mt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </AnimateOnScroll>
            )}

            {/* Challenges */}
            {project.challenges && (
              <AnimateOnScroll delay={80}>
                <section aria-labelledby="challenges-heading">
                  <p className="mono-label mb-4">
                    {language === "id" ? "06 — Kendala" : "06 — Challenges"}
                  </p>
                  <h2 id="challenges-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                    {language === "id" ? "Tantangan & Solusi" : "What Was Difficult"}
                  </h2>
                  <p className="text-foreground-muted text-base leading-relaxed text-justify">
                    {project.challenges}
                  </p>
                </section>
              </AnimateOnScroll>
            )}

            {/* Outcome */}
            {project.outcome && (
              <AnimateOnScroll delay={80}>
                <section aria-labelledby="outcome-heading">
                  <p className="mono-label mb-4">
                    {language === "id" ? "07 — Hasil" : "07 — Result"}
                  </p>
                  <h2 id="outcome-heading" className="text-foreground font-semibold text-xl sm:text-2xl tracking-tight mb-4">
                    {language === "id" ? "Hasil yang Dicapai" : "What Was Delivered"}
                  </h2>
                  <p className="text-foreground-muted text-base leading-relaxed text-justify">
                    {project.outcome}
                  </p>
                </section>
              </AnimateOnScroll>
            )}
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            {/* Tech Stack */}
            <div className="p-7 rounded-2xl border border-white/[0.08] bg-surface">
              <p className="mono-label mb-4">
                {language === "id" ? "Teknologi" : "Technology Stack"}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex px-3 py-1 rounded-full bg-background border border-white/[0.08] font-mono text-[0.62rem] tracking-[0.06em] text-foreground-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta */}
            <div className="p-7 rounded-2xl border border-white/[0.08] bg-surface flex flex-col gap-4">
              <p className="mono-label">
                {language === "id" ? "Detail Proyek" : "Project Details"}
              </p>
              <div className="flex flex-col gap-3">
                {project.year !== "—" && (
                  <div>
                    <p className="font-mono text-[0.55rem] tracking-[0.14em] uppercase text-foreground-subtle mb-1">
                      {language === "id" ? "Tahun" : "Year"}
                    </p>
                    <p className="text-foreground-muted text-sm">{project.year}</p>
                  </div>
                )}
                <div>
                  <p className="font-mono text-[0.55rem] tracking-[0.14em] uppercase text-foreground-subtle mb-1">
                    {language === "id" ? "Peran" : "Role"}
                  </p>
                  <p className="text-foreground-muted text-sm">{project.role}</p>
                </div>
                <div>
                  <p className="font-mono text-[0.55rem] tracking-[0.14em] uppercase text-foreground-subtle mb-1">
                    Status
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.08em] uppercase text-foreground-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground-subtle" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Links */}
            {(project.github || project.liveUrl) && (
              <div className="p-7 rounded-2xl border border-white/[0.08] bg-surface flex flex-col gap-3">
                <p className="mono-label mb-1">
                  {language === "id" ? "Tautan Luar" : "External Links"}
                </p>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground-muted text-sm hover:text-foreground transition-colors duration-200"
                  >
                    <GithubIcon className="w-4 h-4" aria-hidden="true" />
                    {language === "id" ? "Repositori GitHub" : "GitHub Repository"}
                    <ArrowUpRight className="w-3 h-3 ml-auto" aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground-muted text-sm hover:text-foreground transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    {language === "id" ? "Demo Langsung" : "Live Demo"}
                    <ArrowUpRight className="w-3 h-3 ml-auto" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* Prev/Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-20 pt-10 border-t border-border grid sm:grid-cols-2 gap-6"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col gap-2 p-7 rounded-2xl border border-white/[0.08] hover:border-white/30 bg-surface transition-all duration-300"
              aria-label={`Previous project: ${prevProject.title}`}
            >
              <span className="mono-label">
                {language === "id" ? "← Studi Kasus Sebelumnya" : "← Previous Case Study"}
              </span>
              <span className="text-foreground font-semibold text-lg tracking-tight group-hover:text-foreground/90 transition-colors duration-200">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col gap-2 p-7 rounded-2xl border border-white/[0.08] hover:border-white/30 bg-surface transition-all duration-300 sm:text-right"
              aria-label={`Next project: ${nextProject.title}`}
            >
              <span className="mono-label">
                {language === "id" ? "Studi Kasus Berikutnya →" : "Next Case Study →"}
              </span>
              <span className="text-foreground font-semibold text-lg tracking-tight group-hover:text-foreground/90 transition-colors duration-200">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
