"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useResumeModal } from "@/context/ResumeModalContext";

const socialLinks = [
  { label: "GitHub", href: siteConfig.socials.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: LinkedinIcon },
  { label: "Email", href: siteConfig.socials.email, icon: Mail },
];

const highlightSkills = ["Laravel", "PHP", "MySQL", "JavaScript", "Tailwind CSS"];

function AvailabilityDot() {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: "#22c55e" }} />
      <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#22c55e" }} />
    </span>
  );
}

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const { language, t } = useLanguage();
  const { openResumeModal } = useResumeModal();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    /* LIGHT HERO — Matched to iqmal.dev actual homepage (light warm canvas #e8e8e5) */
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-dvh flex flex-col justify-center pt-24 pb-28 sm:pt-28 sm:pb-36 px-4 sm:px-8 lg:px-16 overflow-hidden w-full max-w-full"
      style={{ background: "#e8e8e5", color: "#111114" }}
    >
      {/* Subtle Dot grid background — dark dots on light background */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(rgba(17, 17, 20, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, white 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, white 40%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-[var(--container)] mx-auto w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">

          {/* Left — Editorial Typography with Original Full Content */}
          <div
            className="max-w-2xl w-full"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(24px)",
              transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {/* Social Icons row with accessible touch target */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-6" role="list" aria-label="Social links">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="min-w-[40px] min-h-[40px] p-2 sm:p-2.5 rounded-full inline-flex items-center justify-center transition-all duration-200 cursor-pointer touch-manipulation"
                    style={{ color: "#52525b" }}
                    role="listitem"
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "#111114";
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(17,17,20,0.06)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "#52525b";
                      (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                    }}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            {/* Location + Availability Dot */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
              <span className="font-mono text-[0.62rem] sm:text-[0.65rem] tracking-[0.22em] sm:tracking-[0.28em] uppercase" style={{ color: "#71717a" }}>
                {siteConfig.location}
              </span>
              <span className="w-1 h-1 rounded-full" style={{ background: "rgba(17,17,20,0.20)" }} aria-hidden="true" />
              <span className="flex items-center gap-2 font-mono text-[0.6rem] sm:text-[0.62rem] tracking-[0.14em] uppercase" style={{ color: "#52525b" }}>
                <AvailabilityDot />
                {t("hero.available")}
              </span>
            </div>

            {/* Name — Big Editorial Serif with fluid responsive clamp */}
            <h1 className="font-serif text-[clamp(2.4rem,8.5vw,6.8rem)] leading-[0.94] tracking-tight mb-5 sm:mb-6 break-words" style={{ color: "#111114" }}>
              <span className="block font-normal text-[0.42em] font-sans tracking-[0.14em] uppercase mb-2 not-italic" style={{ color: "#71717a" }}>
                {t("hero.greeting")}
              </span>
              <span className="font-normal">Dimas</span>{" "}
              <em className="italic font-normal" style={{ color: "#52525b" }}>Satrio.</em>
            </h1>

            {/* Role Title */}
            <div className="flex items-center gap-1.5 mb-5">
              <span className="font-sans text-[clamp(1.2rem,2.4vw,1.8rem)] font-light tracking-[0.02em] leading-snug" style={{ color: "#111114" }}>
                {t("hero.role")}
              </span>
              <span
                className="inline-block w-3 h-6 rounded-[1px]"
                style={{
                  background: "#71717a",
                  animation: "blink 1s step-end infinite",
                }}
              />
            </div>

            {/* Detailed Explanation / Tagline */}
            {language === "id" ? (
              <p className="text-base sm:text-lg leading-relaxed max-w-xl mb-8" style={{ color: "#52525b" }}>
                Merancang dan mengembangkan aplikasi web yang andal serta sistem manajemen operasional menggunakan{" "}
                <span style={{ color: "#111114" }} className="font-semibold">Laravel</span>,{" "}
                <span style={{ color: "#111114" }} className="font-semibold">PHP</span>, dan arsitektur data yang bersih.
              </p>
            ) : (
              <p className="text-base sm:text-lg leading-relaxed max-w-xl mb-8" style={{ color: "#52525b" }}>
                Designing and developing robust, reliable web applications and
                operational management systems using{" "}
                <span style={{ color: "#111114" }} className="font-semibold">Laravel</span>,{" "}
                <span style={{ color: "#111114" }} className="font-semibold">PHP</span>, and clean data architectures.
              </p>
            )}

            {/* Core Tech Pills */}
            <div className="flex flex-wrap gap-2 mb-9">
              {highlightSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-[0.68rem] font-mono tracking-wider uppercase transition-colors duration-200"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(17,17,20,0.12)",
                    color: "#52525b",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons: Primary Black Pill + Secondary Ghost Pill */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition-all duration-300 shadow-md"
                style={{
                  background: "#111114",
                  color: "#f4f4f1",
                  border: "1px solid #111114",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#111114";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#111114";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#f4f4f1";
                }}
              >
                {t("hero.viewProjects")}
              </a>
              <button
                type="button"
                onClick={openResumeModal}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer"
                style={{
                  background: "transparent",
                  color: "#52525b",
                  border: "1px solid rgba(17,17,20,0.20)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#111114";
                  (e.currentTarget as HTMLButtonElement).style.color = "#111114";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(17,17,20,0.20)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#52525b";
                }}
                aria-label="Open Resume Modal"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                {t("hero.resume")}
              </button>
            </div>
          </div>

          {/* Right — Editorial Dark Photo Card */}
          <div
            className="flex justify-center lg:justify-end"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "none" : "translateY(28px)",
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s",
            }}
          >
            <div className="relative group w-full max-w-[360px] sm:max-w-[420px]">
              <div
                className="relative rounded-[2.2rem] overflow-hidden transition-all duration-500"
                style={{
                  background: "#16161a",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow: "0 30px 80px rgba(17, 17, 20, 0.25)",
                }}
              >
                {/* Background Code Bracket Decorations </ > */}
                <div className="absolute top-8 left-8 text-white/10 select-none pointer-events-none text-4xl font-mono z-10">
                  &lt;/&gt;
                </div>
                <div className="absolute top-12 right-8 text-white/10 select-none pointer-events-none text-5xl font-mono z-10">
                  &lt;/&gt;
                </div>

                {/* Profile Image Frame — New file dimas-suit-v4.jpg with headroom positioning */}
                <div className="relative aspect-[3.8/4.6] w-full overflow-hidden" style={{ background: "#111114" }}>
                  <Image
                    src="/images/dimas-suit-v4.jpg"
                    alt="Dimas Satrio Nugroho — Web Developer"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-[center_42%] grayscale contrast-[1.05] brightness-[0.98] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(17,17,26,1) 0%, rgba(17,17,26,0.35) 25%, transparent 60%)",
                    }}
                  />
                </div>

                {/* Bottom Status Bar */}
                <div
                  className="absolute inset-x-4 bottom-4 z-30 flex items-center justify-between gap-3 rounded-2xl px-5 py-3.5"
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "#f4f4f1",
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold leading-none text-white tracking-wide">@dmstrio</p>
                    <p className="mt-1 text-[0.7rem] leading-none text-white/60">{t("hero.available")}!</p>
                  </div>
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{
                      background: "#22c55e",
                      boxShadow: "0 0 12px rgba(34, 197, 94, 0.6)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator — Raised up clear of the dark curve */}
        <div
          className="relative z-20 mt-10 sm:mt-12 flex flex-col items-center gap-1.5 pointer-events-none"
          aria-hidden="true"
          style={{
            opacity: mounted ? 0.65 : 0,
            transition: "opacity 1s ease 1s",
          }}
        >
          <div
            className="w-4 h-7 rounded-full flex justify-center p-1"
            style={{ border: "1.5px solid #52525b" }}
          >
            <div
              className="w-1 h-1.5 rounded-full"
              style={{ background: "#111114", animation: "scrollBounce 1.8s ease-in-out infinite" }}
            />
          </div>
          <span className="font-mono text-[0.55rem] tracking-[0.25em] uppercase font-medium" style={{ color: "#52525b" }}>
            {t("hero.scrollDown")}
          </span>
        </div>
      </div>
    </section>
  );
}
