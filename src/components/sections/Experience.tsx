"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getExperiences } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { language, t } = useLanguage();
  const experiences = getExperiences(language);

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
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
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

        <div className="flex flex-col gap-5">
          {experiences.map((exp, i) => (
            <AnimateOnScroll key={exp.id} delay={i * 100}>
              {/* card-hover-light CSS class handles hover box-shadow + border */}
              <article
                className="group card-hover-light grid sm:grid-cols-[auto_1fr] gap-5 sm:gap-10 p-5 sm:p-8 lg:p-10 rounded-2xl"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(17,17,20,0.08)",
                }}
                aria-label={`${exp.role} at ${exp.company}`}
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
                        {exp.role}
                      </h3>
                      <p className="text-sm flex flex-wrap items-center gap-1.5" style={{ color: "#4a4a52" }}>
                        <span className="font-medium" style={{ color: "#111114" }}>{exp.company}</span>{" "}
                        <span style={{ color: "rgba(17,17,20,0.25)" }}>—</span>{" "}
                        <span className="text-xs font-mono tracking-wide" style={{ color: "#8e8e98" }}>
                          {exp.type}
                        </span>
                        {exp.current && (
                          <span
                            className="ml-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[0.55rem] tracking-[0.1em] uppercase font-semibold"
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
                    <div className="flex flex-col sm:items-end gap-1 shrink-0">
                      {exp.startDate !== "—" && (
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] tracking-[0.1em]"
                          style={{
                            color: exp.current ? "#111114" : "#8e8e98",
                            fontWeight: exp.current ? 600 : 400,
                          }}
                        >
                          {exp.startDate} – {exp.endDate}
                        </span>
                      )}
                      <span className="font-mono text-[0.6rem] tracking-[0.08em]" style={{ color: "rgba(17,17,20,0.35)" }}>
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed max-w-3xl text-justify" style={{ color: "#4a4a52" }}>
                    {exp.summary}
                  </p>

                  {exp.responsibilities.length > 0 && (
                    <ul className="flex flex-col gap-2.5" role="list">
                      {exp.responsibilities.map((r, ri) => (
                        <li key={ri} className="flex items-start gap-3 text-sm" style={{ color: "#8e8e98" }}>
                          <span className="mt-1 shrink-0 text-[0.55rem]" style={{ color: "#aeb8b0" }} aria-hidden="true">✦</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2" style={{ borderTop: "1px solid rgba(17,17,20,0.06)" }}>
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
                    <div className="pt-2">
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wide font-medium transition-all duration-200 border"
                        style={{
                          background: "#111114",
                          color: "#f4f4f1",
                          borderColor: "#111114",
                        }}
                        aria-label={`Visit output website for ${exp.company}`}
                      >
                        <span>
                          {language === "id" ? "Output Web:" : "Live Output:"}{" "}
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
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
