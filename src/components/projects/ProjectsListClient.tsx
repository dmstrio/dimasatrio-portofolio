"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { getAllProjects } from "@/data/projects";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { useLanguage } from "@/context/LanguageContext";

export function ProjectsListClient() {
  const { language, t } = useLanguage();
  const projects = getAllProjects(language);

  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <div className="section-container pt-32 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.14em] uppercase text-foreground-subtle hover:text-foreground transition-colors duration-200 mb-12"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          {language === "id" ? "Kembali ke Beranda" : "Back home"}
        </Link>

        <AnimateOnScroll>
          <p className="mono-label mb-4">
            {language === "id" ? "Arsip Portofolio" : "Portfolio Archive"}
          </p>
          <h1 className="text-[clamp(2.6rem,6vw,5.2rem)] font-semibold uppercase tracking-tight leading-none text-foreground mb-6">
            {language === "id" ? "Semua Proyek" : "All Projects"}
          </h1>
          <p className="text-foreground-muted text-base sm:text-lg leading-relaxed text-justify max-w-xl">
            {language === "id"
              ? "Koleksi sistem web dan aplikasi yang dibangun untuk kebutuhan bisnis serta operasional nyata."
              : "Selected web systems and applications built for real-world business and operational requirements."}
          </p>
        </AnimateOnScroll>
      </div>

      {/* Project Grid */}
      <div className="section-container pb-28">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <AnimateOnScroll key={project.slug} delay={i * 80}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-5 p-8 rounded-2xl border border-white/[0.08] hover:border-white/30 bg-surface transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] h-full"
                aria-label={`View ${project.title}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.6rem] tracking-[0.14em] text-foreground-subtle uppercase">
                      {language === "id" ? `Proyek / 0${i + 1}` : `Project / 0${i + 1}`}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[0.55rem] tracking-[0.14em] text-foreground-muted uppercase px-2 py-0.5 rounded-full border border-white/10 bg-surface-elevated">
                        {t("projects.featured")}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 bg-background text-foreground-subtle transition-all duration-300 group-hover:bg-foreground group-hover:text-ink group-hover:border-foreground shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-foreground font-semibold text-xl tracking-tight leading-tight mb-2 group-hover:text-foreground/90 transition-colors duration-200">
                    {project.title}
                  </h2>
                  <p className="font-mono text-[0.62rem] tracking-[0.08em] text-foreground-subtle uppercase">
                    {project.category}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-foreground-muted text-sm leading-relaxed flex-1 text-justify">
                  {project.summary}
                </p>

                {/* Footer Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-3 border-t border-white/[0.05]">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex px-2.5 py-1 rounded-full bg-background border border-white/[0.08] font-mono text-[0.58rem] tracking-[0.06em] text-foreground-subtle"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
}
