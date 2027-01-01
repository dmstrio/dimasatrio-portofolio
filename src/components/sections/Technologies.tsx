"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { skills, categories } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";

const categoryDescriptionsEn: Record<string, string> = {
  Backend: "Server-side logic, APIs, and application architecture",
  "Frontend & Mobile": "Web & mobile interfaces, responsive layouts, and Flutter apps",
  Database: "Data modeling, relational schemas, and query optimization",
  "Tools & DevOps": "Version control, collaboration, and environment tooling",
};

const categoryDescriptionsId: Record<string, string> = {
  Backend: "Logika sisi server, RESTful API, dan arsitektur aplikasi",
  "Frontend & Mobile": "Antarmuka web & mobile, layout responsif, dan aplikasi Flutter",
  Database: "Pemodelan data, skema relasional, dan optimasi kueri",
  "Tools & DevOps": "Kontrol versi Git, kolaborasi, dan tooling lingkungan pengembangan",
};

const categoryLabelsId: Record<string, string> = {
  Backend: "Backend",
  "Frontend & Mobile": "Frontend & Mobile",
  Database: "Basis Data (Database)",
  "Tools & DevOps": "Tools & DevOps",
};

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

export function Technologies() {
  const { language, t } = useLanguage();

  const descriptions = language === "id" ? categoryDescriptionsId : categoryDescriptionsEn;

  return (
    <section
      id="technologies"
      aria-labelledby="tech-heading"
      style={{
        background: "#f5f5f2",
        borderTop: "1px solid rgba(17,17,20,0.08)",
      }}
    >
      <div className="section-container section-padding">
        <AnimateOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <h2
              id="tech-heading"
              className="italic text-[clamp(2.4rem,5vw,3.5rem)] font-bold tracking-tight leading-none"
              style={{ color: "#111114", fontFamily: "Cambria, Georgia, serif" }}
            >
              {t("tech.title")}
            </h2>
            <p
              className="text-sm sm:max-w-xs leading-relaxed text-justify"
              style={{
                color: "#4a4a52",
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              {t("tech.subtitle")}
            </p>
          </div>
        </AnimateOnScroll>

        {/* 4-column chamfered boxes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {categories.map((category, ci) => {
            const catSkills = skills.filter((s) => s.category === category);
            const displayCat = language === "id" ? (categoryLabelsId[category] || category) : category;

            return (
              <AnimateOnScroll key={category} delay={ci * 80}>
                <div
                  className="h-full transition-colors duration-300"
                  style={{
                    ...CHAMFER_STYLE,
                    padding: "1px",
                    background: "rgba(17,17,20,0.12)",
                  }}
                >
                  <div
                    className="tech-cell p-6 sm:p-7 h-full flex flex-col gap-6"
                    style={{
                      ...CHAMFER_STYLE,
                      background: "#ffffff",
                    }}
                  >
                  <div>
                    <p
                      className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-2"
                      style={{ color: "rgba(17,17,20,0.35)" }}
                    >
                      {`0${ci + 1}`}
                    </p>
                    <h3
                      className="font-semibold text-lg tracking-tight"
                      style={{ color: "#111114" }}
                    >
                      {displayCat}
                    </h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "#8e8e98" }}>
                      {descriptions[category]}
                    </p>
                  </div>

                  <ul
                    className="flex flex-col gap-2.5 pt-4"
                    style={{ borderTop: "1px solid rgba(17,17,20,0.08)" }}
                    role="list"
                  >
                    {catSkills.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-2.5 group">
                        <span
                          className="w-1 h-1 rounded-full shrink-0 transition-all duration-300 group-hover:scale-150"
                          style={{ background: skill.primary ? "#111114" : "rgba(17,17,20,0.15)" }}
                          aria-hidden="true"
                        />
                        <span
                          className="font-mono text-[0.72rem] tracking-[0.06em] transition-colors duration-200 group-hover:text-[#111114]"
                          style={{
                            color: skill.primary ? "#111114" : "#8e8e98",
                            fontWeight: skill.primary ? 500 : 400,
                          }}
                        >
                          {skill.name}
                        </span>
                        {skill.primary && (
                          <span
                            className="ml-auto font-mono text-[0.55rem] tracking-[0.12em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            style={{ color: "#aeb8b0" }}
                          >
                            {t("tech.core")}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
