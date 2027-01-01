"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getExperiences } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)",
};

export function Experience() {
  const { language, t } = useLanguage();
  const experiences = getExperiences(language);
  const activeCount = experiences.filter((e) => e.current).length;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [clickedId, setClickedId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setClickedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      style={{
        background: "#edede9",
        borderTop: "1px solid rgba(17,17,20,0.08)",
      }}
    >
      <div className="section-container section-padding">
        <div className="grid lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr] gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header Column */}
          <AnimateOnScroll>
            <div className="lg:sticky lg:top-28">
              <p
                className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-4"
                style={{ color: "rgba(17,17,20,0.40)" }}
              >
                {t("exp.label")}
              </p>
              <h2
                id="experience-heading"
                className="text-[clamp(2rem,4vw,2.75rem)] font-semibold uppercase tracking-tight leading-none mb-4"
                style={{ color: "#111114" }}
              >
                {t("exp.title")}
              </h2>
              <p
                className="text-sm leading-relaxed max-w-xs mb-6"
                style={{ color: "#4a4a52" }}
              >
                {t("exp.subtitle")}
              </p>

              {/* Active count badge with chamfered corners */}
              {activeCount > 0 && (
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5"
                  style={{
                    ...CHAMFER_SM_STYLE,
                    background: "#ffffff",
                    boxShadow: "inset 0 0 0 1px rgba(17,17,20,0.10)",
                  }}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 bg-[#22c55e]" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
                  </span>
                  <span
                    className="font-mono text-[0.62rem] tracking-[0.12em] uppercase font-semibold"
                    style={{ color: "#111114" }}
                  >
                    {activeCount} {language === "id" ? "AKTIF" : "ACTIVE"}
                  </span>
                </div>
              )}
            </div>
          </AnimateOnScroll>

          {/* Right Chamfered Accordion Stack */}
          <div className="flex flex-col gap-3">
            {experiences.map((exp, i) => {
              const isOpen = hoveredId === exp.id || clickedId === exp.id;
              const period =
                exp.startDate !== "—" ? `${exp.startDate} – ${exp.endDate}` : "";

              return (
                <AnimateOnScroll key={exp.id} delay={i * 50}>
                  {/* Outer border layer using chamfered clip-path */}
                  <div
                    className="transition-colors duration-300"
                    style={{
                      ...CHAMFER_STYLE,
                      padding: "1px",
                      background: isOpen
                        ? "rgba(17,17,20,0.32)"
                        : "rgba(17,17,20,0.12)",
                    }}
                    onMouseEnter={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.matchMedia("(hover: hover)").matches
                      ) {
                        setHoveredId(exp.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.matchMedia("(hover: hover)").matches
                      ) {
                        setHoveredId((prev) => (prev === exp.id ? null : prev));
                      }
                    }}
                  >
                    <article
                      className="relative overflow-hidden transition-colors duration-300"
                      style={{
                        ...CHAMFER_STYLE,
                        background: isOpen ? "#f7f7f4" : "#ffffff",
                      }}
                      aria-label={`${exp.role} at ${exp.company}`}
                    >
                      {/* Left accent bar when open */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-300"
                        style={{
                          background: "#111114",
                          opacity: isOpen ? 1 : 0,
                        }}
                      />

                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-center justify-between gap-4 px-5 sm:px-7 py-5 sm:py-6 cursor-pointer"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <span
                            className="font-mono text-[0.65rem] tracking-[0.12em] shrink-0 pt-1"
                            style={{ color: "rgba(17,17,20,0.35)" }}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <h3
                              className="font-semibold text-base sm:text-lg tracking-tight leading-snug"
                              style={{ color: "#111114" }}
                            >
                              {exp.company}
                            </h3>
                            <p
                              className="text-xs sm:text-sm mt-0.5 truncate"
                              style={{ color: "#6e6e77" }}
                            >
                              {exp.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                          {period && (
                            <span
                              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[0.65rem] tracking-[0.04em]"
                              style={{
                                color: exp.current ? "#111114" : "#8e8e98",
                                fontWeight: exp.current ? 500 : 400,
                              }}
                            >
                              {exp.current && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              {period}
                            </span>
                          )}
                          <span
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200"
                            style={{
                              border: "1px solid rgba(17,17,20,0.12)",
                              background: isOpen ? "#111114" : "transparent",
                              color: isOpen ? "#f4f4f1" : "rgba(17,17,20,0.50)",
                            }}
                          >
                            <ChevronDown
                              className="w-3.5 h-3.5 transition-transform duration-300"
                              style={{
                                transform: isOpen
                                  ? "rotate(180deg)"
                                  : "rotate(0deg)",
                              }}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </button>

                      {/* Smooth Accordion Body */}
                      <div
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                        style={{
                          gridTemplateRows: isOpen ? "1fr" : "0fr",
                          opacity: isOpen ? 1 : 0,
                        }}
                      >
                        <div className="overflow-hidden">
                          <div
                            className="px-5 sm:px-7 pb-6 pt-5 flex flex-col gap-4"
                            style={{
                              borderTop: "1px solid rgba(17,17,20,0.07)",
                            }}
                          >
                            <div
                              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.6rem] tracking-[0.08em] uppercase"
                              style={{ color: "#8e8e98" }}
                            >
                              {period && (
                                <span className="sm:hidden inline-flex items-center gap-1.5" style={{ color: exp.current ? "#111114" : "#8e8e98" }}>
                                  {exp.current && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" aria-hidden="true" />
                                  )}
                                  {period}
                                </span>
                              )}
                              {period && (
                                <span className="sm:hidden" style={{ color: "rgba(17,17,20,0.2)" }}>·</span>
                              )}
                              <span>{exp.type}</span>
                              <span style={{ color: "rgba(17,17,20,0.2)" }}>·</span>
                              <span>{exp.location}</span>
                            </div>

                            <p
                              className="text-sm sm:text-base leading-relaxed text-justify"
                              style={{ color: "#4a4a52" }}
                            >
                              {exp.summary}
                            </p>

                            {exp.responsibilities.length > 0 && (
                              <ul className="flex flex-col gap-2" role="list">
                                {exp.responsibilities.map((r, ri) => (
                                  <li
                                    key={ri}
                                    className="flex items-start gap-2.5 text-sm"
                                    style={{ color: "#6e6e77" }}
                                  >
                                    <span
                                      className="mt-1 shrink-0 text-[0.55rem]"
                                      style={{ color: "#aeb8b0" }}
                                      aria-hidden="true"
                                    >
                                      ✦
                                    </span>
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {exp.technologies.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {exp.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="inline-flex px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.06em]"
                                    style={{
                                      ...CHAMFER_SM_STYLE,
                                      background: "#edede9",
                                      color: "#6e6e77",
                                    }}
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}

                            {exp.website && (
                              <div className="pt-1">
                                <a
                                  href={exp.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/link inline-flex items-center gap-1.5 text-xs font-medium transition-opacity duration-200 hover:opacity-75"
                                  style={{ color: "#111114" }}
                                  aria-label={`Visit output website for ${exp.company}`}
                                >
                                  <span>
                                    {exp.website
                                      .replace(/^https?:\/\//, "")
                                      .replace(/\/$/, "")}
                                  </span>
                                  <ArrowUpRight
                                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                    aria-hidden="true"
                                  />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
