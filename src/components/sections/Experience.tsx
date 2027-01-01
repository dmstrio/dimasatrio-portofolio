"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronUp } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getExperiences, type Experience as ExperienceItem } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

const CARDS_PER_ROW = 4;

export function Experience() {
  const { language, t } = useLanguage();
  const experiences = getExperiences(language);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const activeId = pinnedId ?? hoveredId;

  const togglePin = (id: string) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  // Chunk experiences into rows of 4 so the detail panel opens directly beneath the active row
  const rows: { items: ExperienceItem[]; startIndex: number }[] = [];
  for (let i = 0; i < experiences.length; i += CARDS_PER_ROW) {
    rows.push({ items: experiences.slice(i, i + CARDS_PER_ROW), startIndex: i });
  }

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

        {/* Rows of Chamfered Cards with Inline Full-Width Detail Panel Below Each Active Row */}
        <div
          className="flex flex-col gap-4"
          onMouseLeave={() => {
            if (
              typeof window !== "undefined" &&
              window.matchMedia("(hover: hover)").matches
            ) {
              setHoveredId(null);
            }
          }}
        >
          {rows.map(({ items, startIndex }, rowIdx) => {
            const activeInRow = items.find((e) => e.id === activeId) ?? null;

            return (
              <div key={rowIdx} className="flex flex-col">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                  {items.map((exp, idxInRow) => {
                    const globalIdx = startIndex + idxInRow;
                    const isSelected = activeId === exp.id;
                    const isPinned = pinnedId === exp.id;
                    const period =
                      exp.startDate !== "—" ? `${exp.startDate} – ${exp.endDate}` : "";

                    return (
                      <AnimateOnScroll key={exp.id} delay={globalIdx * 40}>
                        <div className="flex flex-col h-full">
                          <div
                            className="h-full transition-colors duration-300"
                            style={{
                              ...CHAMFER_STYLE,
                              padding: "1px",
                              background: isSelected
                                ? "#111114"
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
                          >
                            <button
                              type="button"
                              onClick={() => togglePin(exp.id)}
                              aria-expanded={isSelected}
                              className="w-full h-full text-left p-5 flex flex-col justify-between gap-4 transition-colors duration-300 cursor-pointer"
                              style={{
                                ...CHAMFER_STYLE,
                                background: isSelected ? "#f7f7f4" : "#ffffff",
                              }}
                            >
                              <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="font-mono text-[0.6rem] tracking-[0.14em]"
                                    style={{ color: "rgba(17,17,20,0.35)" }}
                                  >
                                    {String(globalIdx + 1).padStart(2, "0")}
                                  </span>
                                  {exp.current && (
                                    <span
                                      className="inline-flex items-center gap-1 font-mono text-[0.55rem] tracking-[0.1em] uppercase font-semibold"
                                      style={{ color: "#15803d" }}
                                    >
                                      <span
                                        className="w-1.5 h-1.5 rounded-full bg-[#22c55e]"
                                        aria-hidden="true"
                                      />
                                      {language === "id" ? "AKTIF" : "ACTIVE"}
                                    </span>
                                  )}
                                </div>

                                <div className="min-w-0">
                                  <h3
                                    className="font-semibold text-base tracking-tight leading-snug"
                                    style={{ color: "#111114" }}
                                  >
                                    {exp.company}
                                  </h3>
                                  <p
                                    className="text-xs mt-1 leading-snug"
                                    style={{ color: "#52525b" }}
                                  >
                                    {exp.role}
                                  </p>
                                  {period && (
                                    <p
                                      className="font-mono text-[0.62rem] mt-1.5 tracking-[0.03em]"
                                      style={{ color: "#8e8e98" }}
                                    >
                                      {period}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div
                                className="flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.04em] pt-2"
                                style={{
                                  color: isSelected ? "#111114" : "#6e6e77",
                                  fontWeight: isSelected ? 600 : 400,
                                }}
                              >
                                <span>
                                  {isPinned
                                    ? language === "id"
                                      ? "Sembunyikan Detail"
                                      : "Hide Details"
                                    : language === "id"
                                      ? "Lihat Detail"
                                      : "View Details"}
                                </span>
                                {isPinned ? (
                                  <ChevronUp className="w-3 h-3" aria-hidden="true" />
                                ) : (
                                  <span aria-hidden="true">→</span>
                                )}
                              </div>
                            </button>
                          </div>

                          {/* Mobile Inline Detail directly under this card */}
                          {isSelected && (
                            <div
                              className="lg:hidden mt-2.5"
                              style={{
                                ...CHAMFER_STYLE,
                                padding: "1px",
                                background: "#111114",
                              }}
                            >
                              <div
                                className="p-5 flex flex-col gap-4"
                                style={{
                                  ...CHAMFER_STYLE,
                                  background: "#f7f7f4",
                                }}
                              >
                                <div
                                  className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[0.58rem] tracking-[0.1em] uppercase"
                                  style={{
                                    borderBottom: "1px solid rgba(17,17,20,0.08)",
                                    color: "#8e8e98",
                                  }}
                                >
                                  <span>{exp.type}</span>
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
                                        style={{ color: "#4a4a52" }}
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
                                        className="inline-flex px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.04em]"
                                        style={{
                                          ...CHAMFER_SM_STYLE,
                                          background: "#edede9",
                                          color: "#4a4a52",
                                        }}
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                )}

                                {exp.website && (
                                  <a
                                    href={exp.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-medium"
                                    style={{ color: "#111114" }}
                                  >
                                    <span>
                                      {exp.website
                                        .replace(/^https?:\/\//, "")
                                        .replace(/\/$/, "")}
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </a>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </AnimateOnScroll>
                    );
                  })}
                </div>

                {/* Desktop Inline Full-Width Detail Panel directly beneath THIS row with pointer arrow */}
                <div
                  className="hidden lg:grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out"
                  style={{
                    gridTemplateRows: activeInRow ? "1fr" : "0fr",
                    opacity: activeInRow ? 1 : 0,
                    marginTop: activeInRow ? "0.75rem" : "0",
                  }}
                >
                  <div className="overflow-hidden">
                    {activeInRow && (() => {
                      const activeColIndex = items.findIndex((e) => e.id === activeInRow.id);
                      const arrowLeftPercent = ((activeColIndex + 0.5) / CARDS_PER_ROW) * 100;

                      return (
                        <div className="relative pt-2.5">
                          {/* Upward Pointer Arrow pointing directly to the active card */}
                          <span
                            aria-hidden="true"
                            className="absolute top-[2px] w-4 h-4 rotate-45 z-10 transition-[left] duration-300 ease-out"
                            style={{
                              left: `calc(${arrowLeftPercent}% - 8px)`,
                              background: "#f7f7f4",
                              borderTop: "1px solid #111114",
                              borderLeft: "1px solid #111114",
                            }}
                          />
                          <div
                            style={{
                              ...CHAMFER_STYLE,
                              padding: "1px",
                              background: "#111114",
                            }}
                          >
                        <div
                          className="p-6 sm:p-8 flex flex-col gap-6"
                          style={{
                            ...CHAMFER_STYLE,
                            background: "#f7f7f4",
                          }}
                        >
                          {/* Panel Header */}
                          <div
                            className="flex flex-wrap items-center justify-between gap-2 pb-4"
                            style={{ borderBottom: "1px solid rgba(17,17,20,0.08)" }}
                          >
                            <p
                              className="font-mono text-[0.625rem] tracking-[0.18em] uppercase font-semibold"
                              style={{ color: "#111114" }}
                            >
                              {language === "id" ? "DETAIL PENGALAMAN" : "EXPERIENCE DETAILS"}{" "}
                              · {activeInRow.company}
                            </p>
                            <p
                              className="font-mono text-[0.6rem] tracking-[0.12em] uppercase"
                              style={{ color: "#8e8e98" }}
                            >
                              {activeInRow.type} · {activeInRow.location}
                            </p>
                          </div>

                          {/* Two-Column Full-Width Body */}
                          <div className="grid md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] gap-8">
                            {/* Left: Role Info & Tech Stack */}
                            <div className="flex flex-col gap-6">
                              <div>
                                <p
                                  className="font-mono text-[0.58rem] tracking-[0.16em] uppercase mb-3"
                                  style={{ color: "#8e8e98" }}
                                >
                                  {language === "id" ? "INFORMASI PERAN" : "ROLE INFO"}
                                </p>
                                <dl className="flex flex-col gap-2 text-xs">
                                  <div className="flex gap-3">
                                    <dt className="w-16 shrink-0" style={{ color: "#8e8e98" }}>
                                      {language === "id" ? "Peran" : "Role"}
                                    </dt>
                                    <dd className="font-medium" style={{ color: "#111114" }}>
                                      {activeInRow.role}
                                    </dd>
                                  </div>
                                  {activeInRow.startDate !== "—" && (
                                    <div className="flex gap-3">
                                      <dt className="w-16 shrink-0" style={{ color: "#8e8e98" }}>
                                        {language === "id" ? "Periode" : "Period"}
                                      </dt>
                                      <dd style={{ color: "#4a4a52" }}>
                                        {activeInRow.startDate} – {activeInRow.endDate}
                                      </dd>
                                    </div>
                                  )}
                                  <div className="flex gap-3">
                                    <dt className="w-16 shrink-0" style={{ color: "#8e8e98" }}>
                                      Status
                                    </dt>
                                    <dd style={{ color: activeInRow.current ? "#15803d" : "#4a4a52" }}>
                                      {activeInRow.current
                                        ? `${language === "id" ? "Aktif" : "Active"} (${activeInRow.type})`
                                        : activeInRow.type}
                                    </dd>
                                  </div>
                                </dl>
                              </div>

                              {activeInRow.technologies.length > 0 && (
                                <div>
                                  <p
                                    className="font-mono text-[0.58rem] tracking-[0.16em] uppercase mb-3"
                                    style={{ color: "#8e8e98" }}
                                  >
                                    TECH STACK & TOOLS
                                  </p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {activeInRow.technologies.map((tech) => (
                                      <span
                                        key={tech}
                                        className="inline-flex px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.04em]"
                                        style={{
                                          ...CHAMFER_SM_STYLE,
                                          background: "#edede9",
                                          color: "#4a4a52",
                                        }}
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Right: Summary & Responsibilities */}
                            <div className="flex flex-col gap-5">
                              <p
                                className="text-sm leading-relaxed text-justify"
                                style={{ color: "#4a4a52" }}
                              >
                                {activeInRow.summary}
                              </p>

                              {activeInRow.responsibilities.length > 0 && (
                                <div>
                                  <p
                                    className="font-mono text-[0.58rem] tracking-[0.16em] uppercase mb-3"
                                    style={{ color: "#8e8e98" }}
                                  >
                                    {language === "id"
                                      ? "TANGGUNG JAWAB UTAMA"
                                      : "KEY RESPONSIBILITIES"}
                                  </p>
                                  <ul className="flex flex-col gap-2" role="list">
                                    {activeInRow.responsibilities.map((r, ri) => (
                                      <li
                                        key={ri}
                                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                                        style={{ color: "#4a4a52" }}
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
                                </div>
                              )}

                              {activeInRow.website && (
                                <div className="pt-1">
                                  <a
                                    href={activeInRow.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/link inline-flex items-center gap-1.5 text-xs font-medium transition-opacity duration-200 hover:opacity-75"
                                    style={{ color: "#111114" }}
                                  >
                                    <span>
                                      {activeInRow.website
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
                      </div>
                      </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
