"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getAllProjects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

export function FeaturedProjects() {
  const { language, t } = useLanguage();
  const projects = getAllProjects(language);
  const featured =
    projects.find((p) => p.slug === "maukemana") ??
    projects.find((p) => p.featured);
  const homeSlugs = ["good-trouble-barber", "litpers"];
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
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <h2
              id="projects-heading"
              className="italic text-[clamp(2.4rem,5vw,3.5rem)] font-bold tracking-tight leading-none"
              style={{ color: "#f4f4f1", fontFamily: "Cambria, Georgia, serif" }}
            >
              {t("projects.title")}
            </h2>
            <p
              className="text-sm sm:max-w-xs leading-relaxed text-justify"
              style={{
                color: "rgba(244,244,241,0.55)",
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              {t("projects.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        {/* Featured Project — Compact Chamfered Card */}
        {featured && (
          <AnimateOnScroll delay={80}>
            <div
              className="mb-5 transition-colors duration-300"
              style={{
                ...CHAMFER_STYLE,
                padding: "1px",
                background: "rgba(255,255,255,0.12)",
              }}
            >
              <Link
                href={`/projects/${featured.slug}`}
                className="group block transition-colors duration-300 hover:bg-[#1a1a20]"
                style={{
                  ...CHAMFER_STYLE,
                  background: "#16161a",
                }}
                aria-label={`View case study: ${featured.title}`}
              >
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="font-mono text-[0.6rem] tracking-[0.16em] uppercase font-medium px-2.5 py-0.5"
                          style={{
                            ...CHAMFER_SM_STYLE,
                            background: "#23232a",
                            color: "rgba(244,244,241,0.68)",
                          }}
                        >
                          {t("projects.featured")}
                        </span>
                        {featured.year !== "—" && (
                          <span
                            className="font-mono text-[0.62rem] tracking-[0.12em] uppercase"
                            style={{ color: "rgba(244,244,241,0.40)" }}
                          >
                            {featured.year}
                          </span>
                        )}
                      </div>
                      <h3
                        className="font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight"
                        style={{ color: "#f4f4f1" }}
                      >
                        {featured.title}
                      </h3>
                    </div>
                    <span className="arrow-btn-dark shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Category & Role */}
                  <div className="flex flex-wrap gap-2">
                    {[featured.category, featured.role].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex px-3 py-1 font-mono text-[0.62rem] tracking-[0.06em]"
                        style={{
                          ...CHAMFER_SM_STYLE,
                          background: "#0e0e12",
                          color: "rgba(244,244,241,0.48)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p
                    className="text-sm sm:text-base leading-relaxed max-w-2xl text-justify"
                    style={{ color: "rgba(244,244,241,0.62)" }}
                  >
                    {featured.summary}
                  </p>
                </div>
              </Link>
            </div>
          </AnimateOnScroll>
        )}

        {/* Secondary Projects — Compact Chamfered Cards (click for details) */}
        {others.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-5">
            {others.map((project, i) => (
              <AnimateOnScroll key={project.slug} delay={i * 80}>
                <div
                  className="h-full transition-colors duration-300"
                  style={{
                    ...CHAMFER_STYLE,
                    padding: "1px",
                    background: "rgba(255,255,255,0.10)",
                  }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col gap-4 p-6 sm:p-7 h-full transition-colors duration-300 hover:bg-[#1a1a20]"
                    style={{
                      ...CHAMFER_STYLE,
                      background: "#16161a",
                    }}
                    aria-label={`View project: ${project.title}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="font-mono text-[0.6rem] tracking-[0.14em] uppercase"
                        style={{ color: "rgba(244,244,241,0.35)" }}
                      >
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <span className="arrow-btn-dark inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <h3
                        className="font-semibold text-xl tracking-tight leading-tight mb-1.5"
                        style={{ color: "#f4f4f1" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="font-mono text-[0.6rem] tracking-[0.06em] uppercase"
                        style={{ color: "rgba(244,244,241,0.38)" }}
                      >
                        {project.category}
                      </p>
                    </div>

                    <p
                      className="text-sm leading-relaxed flex-1 text-justify line-clamp-3"
                      style={{ color: "rgba(244,244,241,0.55)" }}
                    >
                      {project.summary}
                    </p>
                  </Link>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        )}

        {/* View All CTA */}
        <AnimateOnScroll delay={200}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="btn-ghost-dark inline-flex items-center gap-2 px-6 py-3 font-mono text-[0.65rem] font-semibold tracking-[0.12em] uppercase"
              style={CHAMFER_SM_STYLE}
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
