"use client";

import { useState } from "react";
import { FileText, Download, ChevronDown } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getEducation } from "@/data/education";
import { useLanguage } from "@/context/LanguageContext";
import { TranscriptModal } from "@/components/education/TranscriptModal";

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

export function Education() {
  const { language, t } = useLanguage();
  const [showTranscript, setShowTranscript] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndices, setPinnedIndices] = useState<number[]>([]);
  const educationList = getEducation(language);

  const togglePin = (index: number) => {
    setPinnedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      style={{
        background: "#f5f5f2",
        borderTop: "1px solid rgba(17,17,20,0.08)",
      }}
    >
      <div className="section-container section-padding">
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <h2
              id="education-heading"
              className="italic text-[clamp(2.4rem,5vw,3.5rem)] font-bold tracking-tight leading-none"
              style={{ color: "#111114", fontFamily: "Cambria, Georgia, serif" }}
            >
              {t("edu.title")}
            </h2>
            <p
              className="text-sm sm:max-w-xs leading-relaxed text-justify"
              style={{
                color: "#4a4a52",
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              {t("edu.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        <div className="flex flex-col gap-5">
          {educationList.map((edu, i) => {
            const isPinned = pinnedIndices.includes(i);
            const isOpen = hoveredIndex === i || isPinned;

            return (
              <AnimateOnScroll key={i} delay={80}>
                <div
                  className="transition-colors duration-300"
                  style={{
                    ...CHAMFER_STYLE,
                    padding: "1px",
                    background: isOpen
                      ? "rgba(17,17,20,0.28)"
                      : "rgba(17,17,20,0.12)",
                  }}
                  onMouseEnter={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.matchMedia("(hover: hover)").matches
                    ) {
                      setHoveredIndex(i);
                    }
                  }}
                  onMouseLeave={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.matchMedia("(hover: hover)").matches
                    ) {
                      setHoveredIndex((prev) => (prev === i ? null : prev));
                    }
                  }}
                >
                  <article
                    className="overflow-hidden transition-colors duration-300"
                    style={{
                      ...CHAMFER_STYLE,
                      background: isOpen ? "#fafaf8" : "#ffffff",
                    }}
                    aria-label={`${edu.degree} in ${edu.field} at ${edu.institution}`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePin(i)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-6 sm:p-8 flex flex-col gap-4 cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="min-w-0">
                          <h3
                            className="font-semibold text-xl tracking-tight leading-tight mb-1"
                            style={{ color: "#111114" }}
                          >
                            {edu.institution}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="text-sm" style={{ color: "#4a4a52" }}>
                              {edu.degree} — {edu.field}
                            </span>
                            {edu.honor && (
                              <span
                                className="inline-flex items-center gap-1 px-2.5 py-0.5 font-mono text-[0.6rem] tracking-[0.08em] uppercase font-semibold"
                                style={{
                                  ...CHAMFER_SM_STYLE,
                                  background: "rgba(180, 83, 9, 0.08)",
                                  color: "#b45309",
                                }}
                              >
                                <span>★</span>
                                <span>{edu.honor}</span>
                                <span style={{ opacity: 0.5 }}>•</span>
                                <span>IPK {edu.gpa}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-3 shrink-0">
                          <div className="flex flex-col sm:items-end gap-1">
                            {edu.startYear !== "—" && (
                              <span className="font-mono text-[0.65rem] tracking-[0.1em]" style={{ color: "#8e8e98" }}>
                                {edu.startYear} – {edu.endYear}
                              </span>
                            )}
                            <span className="font-mono text-[0.6rem] tracking-[0.08em]" style={{ color: "rgba(17,17,20,0.35)" }}>
                              {edu.location}
                            </span>
                          </div>
                          <span
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200 shrink-0"
                            style={{
                              border: "1px solid rgba(17,17,20,0.12)",
                              background: isPinned ? "#111114" : "transparent",
                              color: isPinned ? "#f4f4f1" : "rgba(17,17,20,0.50)",
                            }}
                          >
                            <ChevronDown
                              className="w-3.5 h-3.5 transition-transform duration-300"
                              style={{
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                              }}
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>

                      <p
                        className="text-sm sm:text-base leading-relaxed max-w-3xl text-justify"
                        style={{ color: "#4a4a52" }}
                      >
                        {edu.description}
                      </p>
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
                          className="px-6 sm:px-8 pb-6 sm:pb-8 pt-5 flex flex-col gap-5"
                          style={{ borderTop: "1px solid rgba(17,17,20,0.07)" }}
                        >
                          {edu.highlights.length > 0 && (
                            <ul className="flex flex-col gap-2.5" role="list">
                              {edu.highlights.map((h, hi) => (
                                <li
                                  key={hi}
                                  className="flex items-start gap-3 text-sm"
                                  style={{ color: "#6e6e77" }}
                                >
                                  <span
                                    className="mt-1 shrink-0 text-[0.55rem]"
                                    style={{ color: "#aeb8b0" }}
                                    aria-hidden="true"
                                  >
                                    ✦
                                  </span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Actions: View Transcript Modal & Direct Download */}
                          <div
                            className="flex flex-wrap items-center gap-3 pt-4"
                            style={{ borderTop: "1px solid rgba(17,17,20,0.08)" }}
                          >
                            <button
                              type="button"
                              onClick={() => setShowTranscript(true)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm cursor-pointer"
                              style={{
                                ...CHAMFER_SM_STYLE,
                                background: "#111114",
                                color: "#f4f4f1",
                              }}
                            >
                              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {language === "id"
                                  ? "Lihat Transkrip Nilai"
                                  : "View Academic Transcript"}
                              </span>
                            </button>

                            <a
                              href="/transkrip-nilai-dimas-satrio.pdf"
                              download="Transkrip-Nilai-Dimas-Satrio-Nugroho.pdf"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
                              style={{
                                ...CHAMFER_SM_STYLE,
                                background: "#edede9",
                                color: "#4a4a52",
                              }}
                              title={
                                language === "id"
                                  ? "Unduh file PDF transkrip"
                                  : "Download transcript PDF"
                              }
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{language === "id" ? "Unduh PDF" : "Download PDF"}</span>
                            </a>
                          </div>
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

      {/* Transcript Modal Pop-up */}
      <TranscriptModal
        isOpen={showTranscript}
        onClose={() => setShowTranscript(false)}
      />
    </section>
  );
}
