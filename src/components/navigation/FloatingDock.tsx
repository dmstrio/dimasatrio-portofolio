"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Home,
  User,
  FolderGit2,
  Briefcase,
  Mail,
  ArrowUp,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { scrollToTarget } from "@/components/motion/SmoothScroll";

interface DockItem {
  id: string;
  labelEn: string;
  labelId: string;
  icon: React.ElementType;
}

const dockItems: DockItem[] = [
  { id: "home", labelEn: "Home", labelId: "Beranda", icon: Home },
  { id: "about", labelEn: "About", labelId: "Tentang", icon: User },
  { id: "experience", labelEn: "Experience", labelId: "Pengalaman", icon: Briefcase },
  { id: "projects", labelEn: "Projects", labelId: "Proyek", icon: FolderGit2 },
  { id: "contact", labelEn: "Contact", labelId: "Kontak", icon: Mail },
];

export function FloatingDock() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      // Calculate scroll percentage
      if (docHeight > 0) {
        const percent = Math.round(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
        setScrollPercent(percent);
      }

      // Show dock after scrolling past 260px
      setIsVisible(scrollY > 260);

      // Section spy
      const sectionIds = ["home", "about", "experience", "projects", "contact"];
      let current = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = id;
          }
        }
      }

      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollToTarget(el, { offset: -30, duration: 1.2 });
  }, []);

  const scrollToTop = useCallback(() => {
    scrollToTarget(0, { duration: 1.2 });
  }, []);

  return (
    <div
      className={`fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 pointer-events-none ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6 pointer-events-none"
      }`}
      role="navigation"
      aria-label="Quick navigation dock"
    >
      <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full backdrop-blur-xl bg-[#0b0b0d]/88 border border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
        {/* Navigation Items */}
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          const label = language === "id" ? item.labelId : item.labelEn;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "bg-white/15 text-[#f4f4f1] shadow-inner"
                    : "text-white/50 hover:text-white hover:bg-white/10"
                }`}
                aria-label={`Jump to ${label}`}
                aria-current={isActive ? "true" : undefined}
              >
                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform group-hover:scale-110" />

                {/* Subtle active pip */}
                {isActive && (
                  <span
                    className="absolute bottom-1 w-1 h-1 rounded-full bg-[#c8aa6e]"
                    style={{ boxShadow: "0 0 6px #c8aa6e" }}
                    aria-hidden="true"
                  />
                )}
              </button>

              {/* Tooltip */}
              {hoveredItem === item.id && (
                <div
                  className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#16161a] text-[#f4f4f1] border border-white/10 text-[0.6875rem] font-mono whitespace-nowrap shadow-lg animate-in fade-in zoom-in-95 duration-150 pointer-events-none"
                  role="tooltip"
                >
                  {label}
                </div>
              )}
            </div>
          );
        })}

        {/* Divider */}
        <div className="w-[1px] h-4 bg-white/15 mx-0.5" aria-hidden="true" />

        {/* Progress percent */}
        <div
          className="hidden sm:flex items-center justify-center px-2 py-1 text-[0.6875rem] font-mono text-white/55 min-w-[2.5rem] select-none"
          title={`Scroll progress: ${scrollPercent}%`}
          aria-label={`Page progress ${scrollPercent} percent`}
        >
          {scrollPercent}%
        </div>

        {/* Back to top button */}
        <div className="relative group">
          <button
            onClick={scrollToTop}
            onMouseEnter={() => setHoveredItem("top")}
            onMouseLeave={() => setHoveredItem(null)}
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all duration-200 text-white/50 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={language === "id" ? "Kembali ke atas" : "Back to top"}
          >
            <ArrowUp className="w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform group-hover:-translate-y-0.5" />
          </button>

          {hoveredItem === "top" && (
            <div
              className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#16161a] text-[#f4f4f1] border border-white/10 text-[0.6875rem] font-mono whitespace-nowrap shadow-lg animate-in fade-in zoom-in-95 duration-150 pointer-events-none"
              role="tooltip"
            >
              {language === "id" ? "Ke Atas" : "Back to Top"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
