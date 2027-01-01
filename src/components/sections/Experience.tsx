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
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

export function Experience() {
  const { language, t } = useLanguage();
  const experiences = getExperiences(language);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);

  const togglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
        {/* Section Header */}
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <h2
              id="experience-heading"
              className="italic text-[clamp(2.4rem,5vw,3.5rem)] font-bold tracking-tight leading-none"
              style={{ color: "#111114", fontFamily: "Cambria, Georgia, serif" }}
            >
              {t("exp.title")}
            </h2>
            <p
              className="text-sm sm:max-w-xs leading-relaxed text-justify"
              style={{
                color: "#4a4a52",
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              {t("exp.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        {/* Horizontal Chamfered Card Grid (2 compact rows on desktop) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
          {experiences.map((exp, i) => {
            const isPinned = pinnedIds.includes(exp.id);
            const isOpen = hoveredId === exp.id || isPinned;
            const period =
              exp.startDate !== "—" ? `${exp.startDate} – ${exp.endDate}` : "";

            return (
              <AnimateOnScroll key={exp.id} delay={i * 50}>
                <div
                  className="transition-colors duration-300"
                  style={{
                    ...CHAMFER_STYLE,
                    padding: "1px",
                    background: isOpen
                      ? "rgba(17,17,20,0.28)"
                      : "rgba(17,17,20,0.10)",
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
                    className="overflow-hidden transition-colors duration-300"
                    style={{
                      ...CHAMFER_STYLE,
                      background: isOpen ? "#f8f8f5" : "#ffffff",
                    }}
                    aria-label={`${exp.role} at ${exp.company}`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePin(exp.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-5 flex flex-col gap-3 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className="font-mono text-[0.6rem] tracking-[0.14em]"
                          style={{ color: "rgba(17,17,20,0.35)" }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors duration-200 shrink-0"
                          style={{
                            border: "1px solid rgba(17,17,20,0.12)",
                            background: isPinned ? "#111114" : "transparent",
                            color: isPinned ? "#f4f4f1" : "rgba(17,17,20,0.50)",
                          }}
                        >
                          <ChevronDown
                            className="w-3 h-3 transition-transform duration-300"
                            style={{
                              transform: isOpen
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                            }}
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3
                          className="font-semibold text-base tracking-tight leading-snug"
                          style={{ color: "#111114" }}
                        >
                          {exp.company}
                        </h3>
                        <p
                          className="text-xs sm:text-[0.8rem] mt-1 leading-snug"
                          style={{ color: "#52525b" }}
                        >
                          {exp.role}
                        </p>
                      </div>

                      {period && (
                        <div className="pt-1 flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.04em]">
                          {exp.current && (
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            style={{
                              color: exp.current ? "#111114" : "#8e8e98",
                              fontWeight: exp.current ? 500 : 400,
                            }}
                          >
                            {period}
                          </span>
                        </div>
                      )}
                    </button>

                    {/* Slide-down Detail Body */}
                    <div
                      className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="px-5 pb-5 pt-4 flex flex-col gap-3.5"
                          style={{
                            borderTop: "1px solid rgba(17,17,20,0.07)",
                          }}
                        >
                          <div
                            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[0.58rem] tracking-[0.06em] uppercase"
                            style={{ color: "#8e8e98" }}
                          >
                            <span>{exp.type}</span>
                            <span style={{ color: "rgba(17,17,20,0.2)" }}>·</span>
                            <span>{exp.location}</span>
                          </div>

                          <p
                            className="text-xs leading-relaxed text-justify"
                            style={{ color: "#4a4a52" }}
                          >
                            {exp.summary}
                          </p>

                          {exp.responsibilities.length > 0 && (
                            <ul className="flex flex-col gap-1.5" role="list">
                              {exp.responsibilities.map((r, ri) => (
                                <li
                                  key={ri}
                                  className="flex items-start gap-2 text-xs leading-relaxed"
                                  style={{ color: "#6e6e77" }}
                                >
                                  <span
                                    className="mt-0.5 shrink-0 text-[0.5rem]"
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
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="inline-flex px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.05em]"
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
    </section>
  );
}
