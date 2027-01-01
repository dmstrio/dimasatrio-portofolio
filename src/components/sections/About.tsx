"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { getMarqueeSkills } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";

const aboutStatementEn = [
  { words: ["I"], emphasis: false },
  { words: ["develop"], emphasis: false },
  { words: ["web applications"], emphasis: true },
  { words: ["that"], emphasis: false },
  { words: ["solve"], emphasis: false },
  { words: ["real business"], emphasis: true },
  { words: ["problems."], emphasis: true },
];

const aboutStatementId = [
  { words: ["Saya"], emphasis: false },
  { words: ["mengembangkan"], emphasis: false },
  { words: ["aplikasi web"], emphasis: true },
  { words: ["yang"], emphasis: false },
  { words: ["menyelesaikan"], emphasis: false },
  { words: ["masalah bisnis"], emphasis: true },
  { words: ["nyata."], emphasis: true },
];

const aboutParagraphsEn = [
  "I'm an Information Technology graduate from Universitas Pamulang with hands-on experience building web-based systems for real operational environments.",
  "My work focuses on the full development cycle — understanding business logic, designing normalized database schemas, crafting maintainable backend architectures, and delivering reliable software that people rely on daily.",
  "I work primarily with Laravel and PHP on the backend, complemented by modern JavaScript, MySQL, and clean styling frameworks. I place high importance on clean code, system stability, and data integrity.",
];

const aboutParagraphsId = [
  "Saya lulusan Teknik Informatika dari Universitas Pamulang dengan pengalaman langsung membangun sistem berbasis web untuk lingkungan operasional nyata.",
  "Fokus pekerjaan saya mencakup siklus pengembangan menyeluruh — memahami logika bisnis, merancang skema database ternormalisasi, membangun arsitektur backend yang mudah dirawat, dan menghadirkan aplikasi andal yang digunakan setiap hari.",
  "Saya utamanya bekerja dengan Laravel dan PHP di sisi backend, didukung JavaScript modern, MySQL, dan framework styling yang bersih. Saya sangat mengutamakan clean code, stabilitas sistem, dan integritas data.",
];

export function About() {
  const { language } = useLanguage();
  const marqueeSkills = getMarqueeSkills();
  const doubled = [...marqueeSkills, ...marqueeSkills];

  const statement = language === "id" ? aboutStatementId : aboutStatementEn;
  const paragraphs = language === "id" ? aboutParagraphsId : aboutParagraphsEn;

  return (
    /* DARK section — compact padding with smooth scroll-triggered text reveals */
    <section
      id="about"
      aria-label={language === "id" ? "Tentang Saya" : "About"}
      className="dark-section relative overflow-hidden"
      style={{ background: "#111114" }}
    >
      {/* Curved top divider — elegant intrinsic SVG arch upward connection from Hero */}
      <div className="w-full overflow-hidden leading-none pointer-events-none -mt-8 sm:-mt-14 md:-mt-20 relative z-20">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-14 md:h-20 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z"
            fill="#111114"
          />
        </svg>
      </div>

      {/* Statement & Content — Balanced vertical padding */}
      <div className="section-container pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 relative z-10">
        
        {/* Main Statement — Plus Jakarta Sans + Cambria italic emphasis */}
        <AnimateOnScroll delay={50} direction="up">
          <h2
            className="text-[clamp(1.75rem,3.8vw,3.2rem)] leading-[1.18] tracking-tight mb-12 max-w-4xl"
            aria-label={
              language === "id"
                ? "Saya mengembangkan aplikasi web yang menyelesaikan masalah bisnis nyata."
                : "I develop web applications that solve real business problems."
            }
          >
            {statement.map((group, gi) => (
              <span key={gi}>
                <span
                  className="transition-colors duration-500"
                  style={{
                    color: group.emphasis ? "#f4f4f1" : "rgba(244,244,241,0.42)",
                    fontWeight: group.emphasis ? 700 : 400,
                    fontStyle: group.emphasis ? "italic" : "normal",
                    fontFamily: group.emphasis
                      ? "Cambria, Georgia, serif"
                      : "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {group.words.join(" ")}
                </span>
                {gi < statement.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </AnimateOnScroll>

        {/* 3-Column Paragraphs — Staggered Scroll Reveal as user scrolls down */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-6xl">
          {paragraphs.map((para, i) => (
            <AnimateOnScroll key={i} delay={i * 140} direction="up">
              <div className="flex flex-col gap-2.5 group">
                <span
                  className="font-mono text-[0.6rem] tracking-[0.16em] uppercase transition-colors duration-300 group-hover:text-[#aeb8b0]"
                  style={{ color: "rgba(174,184,176,0.75)" }}
                >
                  {`0${i + 1} / ${language === "id" ? "Perspektif" : "Perspective"}`}
                </span>
                <p
                  className="text-sm sm:text-base leading-relaxed text-justify"
                  style={{ color: "rgba(244,244,241,0.58)" }}
                >
                  {para}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {/* Tech Marquee */}
      <div
        className="overflow-hidden py-4 mask-fade-x"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div
          className="flex gap-12 whitespace-nowrap"
          style={{ animation: "marquee 28s linear infinite" }}
          aria-hidden="true"
        >
          {doubled.map((skill, i) => (
            <div key={i} className="flex items-center gap-12 shrink-0">
              <span
                className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] cursor-default transition-colors duration-300"
                style={{ color: "rgba(244,244,241,0.28)" }}
              >
                {skill}
              </span>
              <span className="text-[0.65rem] select-none" style={{ color: "rgba(244,244,241,0.10)" }}>✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
