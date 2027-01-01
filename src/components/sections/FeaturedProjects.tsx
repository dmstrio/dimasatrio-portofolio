"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getAllProjects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export function FeaturedProjects() {
  const { language, t } = useLanguage();
  const projects = getAllProjects(language);
  const featured = projects.find((p) => p.slug === "maukemana") ?? projects.find((p) => p.featured);
  const homeSlugs = ["litpers", "good-trouble-barber", "bs-finance"];
  const others = homeSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    /* DARK section — strong visual anchor */
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        background: "#0b0b0d",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="section-container section-padding">
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
            <div>
              <p
                className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-4"
                style={{ color: "rgba(244,244,241,0.38)" }}
              >
                {t("projects.label")}
              </p>
              <h2
                id="projects-heading"
                className="text-[clamp(2rem,4.5vw,3rem)] font-semibold uppercase tracking-tight leading-none"
                style={{ color: "#f4f4f1" }}
              >
                {t("projects.title")}
              </h2>
            </div>
            <p className="text-sm sm:max-w-xs sm:text-right leading-relaxed" style={{ color: "rgba(244,244,241,0.45)" }}>
              {t("projects.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        {/* Featured Project */}
        {featured && (
          <AnimateOnScroll delay={80}>
            <Link
              href={`/projects/${featured.slug}`}
              className="group block mb-6 rounded-2xl overflow-hidden card-hover-dark"
              style={{
                background: "#16161a",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              aria-label={`View case study: ${featured.title}`}
            >
              <div className="grid lg:grid-cols-[1fr_auto] gap-0">
                {/* Content */}
                <div className="p-5 sm:p-8 lg:p-12 flex flex-col gap-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="font-mono text-[0.6rem] tracking-[0.16em] uppercase font-medium px-2.5 py-0.5 rounded-full"
                          style={{
                            background: "#1e1e24",
                            border: "1px solid rgba(255,255,255,0.10)",
                            color: "rgba(244,244,241,0.58)",
                          }}
                        >
                          {t("projects.featured")}
                        </span>
                        {featured.year !== "—" && (
                          <>
                            <span className="w-px h-3" style={{ background: "rgba(255,255,255,0.10)" }} aria-hidden="true" />
                            <span className="font-mono text-[0.6rem] tracking-[0.14em] uppercase" style={{ color: "rgba(244,244,241,0.35)" }}>
                              {featured.year}
                            </span>
                          </>
                        )}
                      </div>
                      <h3
                        className="font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight"
                        style={{ color: "#f4f4f1" }}
                      >
                        {featured.title}
                      </h3>
                    </div>
                    {/* Arrow — hover handled by group + arrow-btn-dark CSS */}
                    <span className="arrow-btn-dark shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-2.5">
                    {[featured.category, featured.role].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex px-3 py-1 rounded-full font-mono text-[0.62rem] tracking-[0.08em]"
                        style={{
                          background: "#0b0b0d",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(244,244,241,0.45)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: "rgba(244,244,241,0.58)" }}>
                    {featured.summary}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-2" role="list">
                    {featured.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs" style={{ color: "rgba(244,244,241,0.38)" }}>
                        <span className="shrink-0 mt-0.5 text-[0.55rem]" style={{ color: "rgba(174,184,176,0.60)" }} aria-hidden="true">✦</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    {featured.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex px-2.5 py-1 rounded-full font-mono text-[0.6rem] tracking-[0.08em]"
                        style={{
                          background: "#0b0b0d",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(244,244,241,0.38)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative index accent */}
                <div
                  className="hidden lg:flex flex-col items-center justify-center w-48 xl:w-60 p-8"
                  style={{ borderLeft: "1px solid rgba(255,255,255,0.06)", background: "#111114" }}
                  aria-hidden="true"
                >
                  <span
                    className="font-serif italic text-[6rem] xl:text-[8rem] leading-none select-none"
                    style={{ color: "rgba(244,244,241,0.06)" }}
                  >
                    01
                  </span>
                  <p className="font-mono text-[0.55rem] tracking-[0.2em] uppercase mt-4 text-center" style={{ color: "rgba(244,244,241,0.25)" }}>
                    {t("projects.caseStudy")}
                  </p>
                </div>
              </div>
            </Link>
          </AnimateOnScroll>
        )}

        {/* Secondary Projects */}
        {others.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((project, i) => (
              <AnimateOnScroll key={project.slug} delay={i * 80}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col gap-5 p-5 sm:p-8 rounded-2xl card-hover-dark-sm h-full"
                  style={{
                    background: "#16161a",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                  aria-label={`View project: ${project.title}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] tracking-[0.14em] uppercase" style={{ color: "rgba(244,244,241,0.30)" }}>
                      {language === "id" ? `Proyek / 0${i + 2}` : `Project / 0${i + 2}`}
                    </span>
                    <span className="arrow-btn-dark inline-flex items-center justify-center w-9 h-9 rounded-full">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl tracking-tight leading-tight mb-2" style={{ color: "#f4f4f1" }}>
                      {project.title}
                    </h3>
                    <p className="font-mono text-[0.62rem] tracking-[0.08em] uppercase" style={{ color: "rgba(244,244,241,0.30)" }}>
                      {project.category}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(244,244,241,0.55)" }}>
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex px-2.5 py-1 rounded-full font-mono text-[0.6rem] tracking-[0.06em]"
                        style={{
                          background: "#0b0b0d",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(244,244,241,0.35)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        )}

        {/* View All CTA */}
        <AnimateOnScroll delay={200}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="btn-ghost-dark inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-[0.65rem] font-semibold tracking-[0.12em] uppercase"
            >
              {t("projects.viewAll")}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
