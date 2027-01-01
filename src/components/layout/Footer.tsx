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

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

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
      <div className="section-container py-12 sm:py-16 lg:py-20" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-3xl">
          <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] tracking-tight mb-5">
            <span
              className="block font-bold"
              style={{
                color: "#aeb8b0",
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              }}
            >
              {language === "id" ? "Mari bangun sesuatu" : "Let's build something"}
            </span>
            <span
              className="block italic font-bold mt-1"
              style={{ color: "#f4f4f1", fontFamily: "Cambria, Georgia, serif" }}
            >
              {language === "id" ? "yang bermanfaat." : "meaningful together."}
            </span>
          </h2>
          <p
            className="text-sm sm:text-base leading-relaxed max-w-xl mb-7 sm:mb-8 text-justify"
            style={{
              color: "rgba(244,244,241,0.58)",
              fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
            }}
          >
            {t("footer.subtitle")}
          </p>
          <div className="flex flex-wrap gap-3">
            {/* Primary CTA — Chamfered off-white fill on dark bg */}
            <a
              href={siteConfig.socials.email}
              className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer hover:opacity-85"
              style={{
                ...CHAMFER_SM_STYLE,
                background: "#f4f4f1",
                color: "#0b0b0d",
              }}
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {t("footer.emailBtn")}
            </a>
            {/* Secondary chamfered button */}
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer hover:opacity-80"
              style={{
                ...CHAMFER_SM_STYLE,
                background: "#1c1c22",
                color: "#f4f4f1",
              }}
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
