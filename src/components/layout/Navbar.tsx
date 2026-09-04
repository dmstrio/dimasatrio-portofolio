"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useResumeModal } from "@/context/ResumeModalContext";

const socialLinks = [
  { label: "GitHub", href: siteConfig.socials.github },
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
  { label: "Email", href: siteConfig.socials.email },
  { label: "Resume", href: siteConfig.resume.path },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const { openResumeModal } = useResumeModal();

  const navLinks = [
    { label: t("nav.home"), href: "#home", index: "01" },
    { label: t("nav.about"), href: "#about", index: "02" },
    { label: t("nav.experience"), href: "#experience", index: "03" },
    { label: t("nav.projects"), href: "#projects", index: "04" },
    { label: t("nav.contact"), href: "#contact", index: "05" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* ── Header ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "py-2.5 px-4 sm:px-8 lg:px-16" : "py-4 px-4 sm:px-8 lg:px-16"
        }`}
        aria-label="Main navigation"
      >
        {/* Logo — serif italic monogram + cream pill label */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group"
          aria-label="Dimas Satrio Nugroho — home"
          onClick={handleLinkClick}
        >
          {/* Monogram mark — near-black circle with italic initial */}
          <span
            className="inline-grid w-9 h-9 place-items-center rounded-full font-serif italic text-base font-normal shrink-0 transition-transform duration-300 group-hover:rotate-6"
            aria-hidden="true"
            style={{
              background: "#111114",
              color: "#f4f4f1",
            }}
          >
            D
          </span>
          {/* Portfolio label */}
          <span
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full font-mono text-[0.62rem] font-semibold tracking-[0.18em] uppercase transition-all duration-300"
            style={{
              background: "rgba(232, 232, 229, 0.90)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(17, 17, 20, 0.12)",
              color: "#111114",
              boxShadow: "0 4px 16px rgba(17, 17, 20, 0.06)",
            }}
          >
            Dimas / Portfolio
          </span>
        </a>

        {/* Right Navigation Controls: Language Toggle + Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Toggle Pill */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Toggle language between English and Indonesian"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-full font-mono text-[0.65rem] tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer"
            style={{
              background: "rgba(232, 232, 229, 0.90)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(17, 17, 20, 0.12)",
              boxShadow: "0 8px 30px rgba(17, 17, 20, 0.08)",
            }}
          >
            <span
              className={`transition-colors duration-200 ${
                language === "en" ? "font-bold text-[#111114]" : "text-[#8e8e98]"
              }`}
            >
              EN
            </span>
            <span style={{ color: "rgba(17, 17, 20, 0.25)" }}>/</span>
            <span
              className={`transition-colors duration-200 ${
                language === "id" ? "font-bold text-[#111114]" : "text-[#8e8e98]"
              }`}
            >
              ID
            </span>
          </button>

          {/* Menu Toggle */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? t("nav.close") : t("nav.menu")}
            aria-expanded={isOpen}
            aria-controls="nav-panel"
            className="inline-flex items-center gap-2 px-4 py-2 sm:py-2.5 rounded-full font-mono text-[0.65rem] font-semibold tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer"
            style={{
              background: "rgba(232, 232, 229, 0.90)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(17, 17, 20, 0.12)",
              color: "#111114",
              boxShadow: "0 8px 30px rgba(17, 17, 20, 0.08)",
            }}
          >
            <span aria-hidden="true">{isOpen ? t("nav.close") : t("nav.menu")}</span>
            {isOpen ? (
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Menu className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* ── Backdrop ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 backdrop-blur-sm"
          style={{ background: "rgba(11, 11, 13, 0.55)" }}
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ── Menu Panel ── */}
      <nav
        id="nav-panel"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[clamp(360px,44vw,560px)] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "#1e1e1e",
          color: "#f4f4f1",
        }}
      >
        {/* Panel header */}
        <div
          className="flex items-center justify-between px-8 pt-7 pb-6 shrink-0"
          style={{ borderBottom: "1px solid rgba(244, 244, 241, 0.08)" }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.62rem] tracking-[0.24em] uppercase" style={{ color: "rgba(244,244,241,0.40)" }}>
              {t("nav.navigation")}
            </span>
            {/* Language Switcher inside Drawer */}
            <div className="flex items-center gap-1 bg-[#141416] px-2.5 py-1 rounded-full border border-white/10 font-mono text-[0.6rem]">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`transition-colors ${language === "en" ? "text-white font-bold" : "text-white/40 hover:text-white"}`}
              >
                EN
              </button>
              <span className="text-white/20">/</span>
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className={`transition-colors ${language === "id" ? "text-white font-bold" : "text-white/40 hover:text-white"}`}
              >
                ID
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer"
            style={{
              border: "1px solid rgba(244,244,241,0.12)",
              color: "rgba(244,244,241,0.45)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#f4f4f1";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(244,244,241,0.30)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "rgba(244,244,241,0.45)";
              (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(244,244,241,0.12)";
            }}
          >
            {t("nav.close")} <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        {/* Nav Links */}
        <ul
          role="list"
          className="flex-1 flex flex-col justify-center px-8 gap-1 overflow-y-auto"
        >
          {navLinks.map((link) => (
            <li key={link.href} className="overflow-hidden">
              <a
                href={link.href}
                onClick={handleLinkClick}
                className="group flex items-baseline gap-4 py-3 transition-colors duration-200"
                tabIndex={isOpen ? 0 : -1}
                style={{ borderBottom: "1px solid rgba(244,244,241,0.08)" }}
              >
                <span
                  className="font-mono text-[0.6rem] tracking-[0.14em] shrink-0 pt-1 transition-colors duration-200"
                  style={{ color: "rgba(174,184,176,0.80)" }}
                >
                  {link.index}
                </span>
                <span
                  className="font-serif italic text-[clamp(2.4rem,5.5vw,3.5rem)] leading-none tracking-tight transition-colors duration-200"
                  style={{ color: "#f4f4f1" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#aeb8b0";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#f4f4f1";
                  }}
                >
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Social Links */}
        <div
          className="px-8 py-7 shrink-0"
          style={{ borderTop: "1px solid rgba(244,244,241,0.08)" }}
        >
          <p
            className="font-mono text-[0.62rem] tracking-[0.24em] uppercase mb-4"
            style={{ color: "#aeb8b0" }}
          >
            {t("nav.socials")}
          </p>
          <ul role="list" className="flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                {social.label === "Resume" ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      openResumeModal();
                    }}
                    className="font-mono text-[0.65rem] tracking-[0.10em] uppercase transition-colors duration-200 cursor-pointer"
                    tabIndex={isOpen ? 0 : -1}
                    style={{ color: "rgba(244,244,241,0.45)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#f4f4f1";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "rgba(244,244,241,0.45)";
                    }}
                  >
                    {social.label}
                  </button>
                ) : (
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-mono text-[0.65rem] tracking-[0.10em] uppercase transition-colors duration-200"
                    tabIndex={isOpen ? 0 : -1}
                    style={{ color: "rgba(244,244,241,0.45)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#f4f4f1";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "rgba(244,244,241,0.45)";
                    }}
                  >
                    {social.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
