"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getExperiences } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { language, t } = useLanguage();
  const experiences = getExperiences(language);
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
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p
                className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-4"
                style={{ color: "rgba(17,17,20,0.38)" }}
              >
                {t("exp.label")}
              </p>
              <h2
                id="experience-heading"
                className="text-[clamp(2rem,4.5vw,3rem)] font-semibold uppercase tracking-tight leading-none"
                style={{ color: "#111114" }}
              >
                {t("exp.title")}
              </h2>
            </div>
            <p className="text-sm sm:max-w-xs sm:text-right leading-relaxed" style={{ color: "#4a4a52" }}>
              {t("exp.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        <div className="flex flex-col gap-3">
          {experiences.map((exp, i) => {
            const isOpen = hoveredId === exp.id || clickedId === exp.id;
            const period =
              exp.startDate !== "—" ? `${exp.startDate} – ${exp.endDate}` : "";

            return (
              <AnimateOnScroll key={exp.id} delay={i * 60}>
                <article
                  className="card-hover-light rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "#ffffff",
                    border: isOpen
                      ? "1px solid rgba(17,17,20,0.18)"
                      : "1px solid rgba(17,17,20,0.08)",
                  }}
                  onMouseEnter={() => {
                    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                      setHoveredId(exp.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                      setHoveredId((prev) => (prev === exp.id ? null : prev));
                    }
                  }}
                  aria-label={`${exp.role} at ${exp.company}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-4 px-5 sm:px-7 py-5 sm:py-6 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <h3
                        className="font-semibold text-base sm:text-lg tracking-tight leading-snug"
                        style={{ color: "#111114" }}
                      >
                        {exp.company}
                      </h3>
                      <p
                        className="text-xs sm:text-sm mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1"
                        style={{ color: "#4a4a52" }}
                      >
                        <span>{exp.role}</span>
                        {period && (
                          <>
                            <span style={{ color: "rgba(17,17,20,0.28)" }}>·</span>
                            <span
                              style={{
                                color: exp.current ? "#111114" : "#8e8e98",
                                fontWeight: exp.current ? 500 : 400,
                              }}
                            >
                              {period}
                            </span>
                          </>
                        )}
                        {exp.current && (
                          <span
                            className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[0.55rem] tracking-[0.1em] uppercase font-semibold"
                            style={{
                              background: "rgba(34, 197, 94, 0.10)",
                              color: "#15803d",
                              border: "1px solid rgba(34, 197, 94, 0.25)",
                            }}
                          >
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 bg-[#22c55e]" />
                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#22c55e]" />
                            </span>
                            {language === "id" ? "Aktif" : "Active"}
                          </span>
                        )}
                      </p>
                    </div>
                    <ChevronDown
                      className="w-4 h-4 shrink-0 transition-transform duration-300"
                      style={{
                        color: "rgba(17,17,20,0.45)",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                      aria-hidden="true"
                    />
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
                        className="px-5 sm:px-7 pb-6 pt-5 flex flex-col gap-5"
                        style={{ borderTop: "1px solid rgba(17,17,20,0.06)" }}
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.6rem] tracking-[0.08em] uppercase" style={{ color: "#8e8e98" }}>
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
                                className="inline-flex px-2.5 py-1 rounded-full font-mono text-[0.58rem] tracking-[0.06em]"
                                style={{
                                  background: "#f5f5f2",
                                  border: "1px solid rgba(17,17,20,0.10)",
                                  color: "#8e8e98",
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
                                {exp.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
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
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
