"use client";

import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getEducation } from "@/data/education";
import { useLanguage } from "@/context/LanguageContext";
import { TranscriptModal } from "@/components/education/TranscriptModal";

export function Education() {
  const { language, t } = useLanguage();
  const [showTranscript, setShowTranscript] = useState(false);
  const educationList = getEducation(language);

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
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
            <div>
              <p
                className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-4"
                style={{ color: "rgba(17,17,20,0.38)" }}
              >
                {t("edu.label")}
              </p>
              <h2
                id="education-heading"
                className="text-[clamp(2rem,4.5vw,3rem)] font-semibold uppercase tracking-tight leading-none"
                style={{ color: "#111114" }}
              >
                {t("edu.title")}
              </h2>
            </div>
            <p className="text-sm sm:max-w-xs sm:text-right leading-relaxed" style={{ color: "#4a4a52" }}>
              {t("edu.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        <div className="flex flex-col gap-5">
          {educationList.map((edu, i) => (
            <AnimateOnScroll key={i} delay={80}>
              <article
                className="card-hover-light grid sm:grid-cols-[auto_1fr] gap-5 sm:gap-10 p-5 sm:p-8 lg:p-10 rounded-2xl"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(17,17,20,0.08)",
                }}
                aria-label={`${edu.degree} in ${edu.field} at ${edu.institution}`}
              >
                {/* Index */}
                <div className="shrink-0 pt-0.5">
                  <span
                    className="font-mono text-[0.62rem] tracking-[0.14em]"
                    style={{ color: "rgba(17,17,20,0.30)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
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
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[0.6rem] tracking-[0.08em] uppercase font-semibold"
                            style={{
                              background: "rgba(180, 83, 9, 0.08)",
                              color: "#b45309",
                              border: "1px solid rgba(180, 83, 9, 0.22)",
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
                    <div className="flex flex-col sm:items-end gap-1 shrink-0">
                      {edu.startYear !== "—" && (
                        <span className="font-mono text-[0.65rem] tracking-[0.1em]" style={{ color: "#8e8e98" }}>
                          {edu.startYear} – {edu.endYear}
                        </span>
                      )}
                      <span className="font-mono text-[0.6rem] tracking-[0.08em]" style={{ color: "rgba(17,17,20,0.35)" }}>
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed max-w-3xl text-justify" style={{ color: "#4a4a52" }}>
                    {edu.description}
                  </p>

                  {edu.highlights.length > 0 && (
                    <ul
                      className="flex flex-col gap-2.5 pt-2"
                      style={{ borderTop: "1px solid rgba(17,17,20,0.06)" }}
                      role="list"
                    >
                      {edu.highlights.map((h, hi) => (
                        <li key={hi} className="flex items-start gap-3 text-sm" style={{ color: "#8e8e98" }}>
                          <span className="mt-1 shrink-0 text-[0.55rem]" style={{ color: "#aeb8b0" }} aria-hidden="true">✦</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Actions: View Transcript Modal & Direct Download */}
                  <div className="flex flex-wrap items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(17,17,20,0.08)" }}>
                    <button
                      type="button"
                      onClick={() => setShowTranscript(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm cursor-pointer"
                      style={{
                        background: "#111114",
                        color: "#f4f4f1",
                        border: "1px solid #111114",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                        (e.currentTarget as HTMLButtonElement).style.color = "#111114";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#111114";
                        (e.currentTarget as HTMLButtonElement).style.color = "#f4f4f1";
                      }}
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{language === "id" ? "Lihat Transkrip Nilai" : "View Academic Transcript"}</span>
                    </button>

                    <a
                      href="/transkrip-nilai-dimas-satrio.pdf"
                      download="Transkrip-Nilai-Dimas-Satrio-Nugroho.pdf"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
                      style={{
                        background: "transparent",
                        color: "#52525b",
                        border: "1px solid rgba(17,17,20,0.20)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "#111114";
                        (e.currentTarget as HTMLAnchorElement).style.color = "#111114";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(17,17,20,0.20)";
                        (e.currentTarget as HTMLAnchorElement).style.color = "#52525b";
                      }}
                      title={language === "id" ? "Unduh file PDF transkrip" : "Download transcript PDF"}
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{language === "id" ? "Unduh PDF" : "Download PDF"}</span>
                    </a>
                  </div>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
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
