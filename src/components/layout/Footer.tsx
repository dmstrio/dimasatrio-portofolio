"use client";

import { useState, useEffect } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

function LocalClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums" style={{ color: "rgba(244,244,241,0.38)" }}>
      {time ? `WIB ${time}` : "WIB --:--:--"}
    </span>
  );
}

export function Footer() {
  const { language, t } = useLanguage();

  return (
    /* DARK section — strong editorial closer */
    <footer
      id="contact"
      style={{ background: "#0b0b0d" }}
      aria-label="Site footer"
    >
      {/* CTA Section — Proportional, compact, and balanced */}
      <div className="section-container py-10 sm:py-12 lg:py-16" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-3xl">
          <p
            className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-3"
            style={{ color: "rgba(244,244,241,0.38)" }}
          >
            {t("footer.label")}
          </p>
          <h2
            className="font-serif italic text-[clamp(2.4rem,5.5vw,4.6rem)] leading-none tracking-tight mb-4"
            style={{ color: "#f4f4f1" }}
          >
            {t("footer.title")}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed max-w-xl mb-6 sm:mb-8" style={{ color: "rgba(244,244,241,0.55)" }}>
            {t("footer.subtitle")}
          </p>
          <div className="flex flex-wrap gap-4">
            {/* Primary CTA — off-white fill on dark bg */}
            <a
              href={siteConfig.socials.email}
              className="btn-fill-dark inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-mono text-[0.68rem] font-bold tracking-[0.14em] uppercase cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {t("footer.emailBtn")}
            </a>
            {/* Secondary ghost */}
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-dark inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-mono text-[0.68rem] font-semibold tracking-[0.12em] uppercase"
            >
              <LinkedinIcon className="w-3.5 h-3.5" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="section-container py-4 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Left */}
          <div className="flex items-center gap-5">
            <span
              className="font-mono text-[0.6rem] tracking-[0.14em] uppercase"
              style={{ color: "rgba(244,244,241,0.30)" }}
            >
              Dimas Satrio Nugroho
            </span>
            <span style={{ color: "rgba(244,244,241,0.12)" }} aria-hidden="true">/</span>
            <LocalClock />
          </div>

          {/* Center */}
          <p
            className="font-mono text-[0.6rem] tracking-[0.1em] uppercase"
            style={{ color: "rgba(244,244,241,0.25)" }}
          >
            {language === "id"
              ? `© ${new Date().getFullYear()} — Hak cipta dilindungi`
              : `© ${new Date().getFullYear()} — All rights reserved`}
          </p>

          {/* Right — Social icons with CSS class hover */}
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="footer-social"
            >
              <GithubIcon className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social"
            >
              <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.email}
              aria-label="Email"
              className="footer-social p-1.5 inline-flex items-center justify-center cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
