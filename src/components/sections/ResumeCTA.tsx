"use client";

import { Download, FileText, Eye } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useResumeModal } from "@/context/ResumeModalContext";

const CHAMFER_STYLE = {
  clipPath:
    "polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px)",
};

const CHAMFER_SM_STYLE = {
  clipPath:
    "polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)",
};

export function ResumeCTA() {
  const { language } = useLanguage();
  const { openResumeModal } = useResumeModal();

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      style={{
        background: "#edede9",
        borderTop: "1px solid rgba(17,17,20,0.08)",
      }}
    >
      <div className="section-container py-16 sm:py-20">
        <AnimateOnScroll>
          <div
            style={{
              ...CHAMFER_STYLE,
              padding: "1px",
              background: "rgba(17,17,20,0.12)",
            }}
          >
            <div
              className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8 p-6 sm:p-10 lg:p-12"
              style={{
                ...CHAMFER_STYLE,
                background: "#ffffff",
              }}
            >
              {/* Left */}
              <div className="flex items-start gap-5">
                <div
                  className="inline-flex items-center justify-center w-12 h-12 shrink-0"
                  style={{
                    ...CHAMFER_SM_STYLE,
                    background: "#edede9",
                  }}
                >
                  <FileText className="w-5 h-5" style={{ color: "#6e6e77" }} aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="resume-heading"
                    className="italic font-bold text-2xl sm:text-3xl tracking-tight leading-tight"
                    style={{ color: "#111114", fontFamily: "Cambria, Georgia, serif" }}
                  >
                    Resume &amp; Curriculum Vitae
                  </h2>
                  <p
                    className="text-sm mt-2 leading-relaxed max-w-lg text-justify"
                    style={{
                      color: "#4a4a52",
                      fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    {language === "id"
                      ? "Ringkasan lengkap kualifikasi profesional, pengalaman pengembangan aplikasi web & mobile, keahlian teknis, dan riwayat akademik."
                      : "A complete overview of my professional experience, engineering capabilities, and academic foundation."}
                  </p>
                </div>
              </div>

              {/* CTAs — Chamfered buttons matching Education section */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={openResumeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-sm cursor-pointer hover:opacity-85"
                  style={{
                    ...CHAMFER_SM_STYLE,
                    background: "#111114",
                    color: "#f4f4f1",
                  }}
                  aria-label={language === "id" ? "Buka pop-up pratinjau resume" : "Open resume preview modal"}
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === "id" ? "Lihat Resume" : "View Resume"}</span>
                </button>

                <a
                  href={siteConfig.resume.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="cv-dimas-satrio-nugroho.pdf"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer hover:opacity-80"
                  style={{
                    ...CHAMFER_SM_STYLE,
                    background: "#edede9",
                    color: "#4a4a52",
                  }}
                  aria-label={language === "id" ? "Unduh berkas resume PDF" : "Download resume PDF"}
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === "id" ? "Unduh PDF" : "Download PDF"}</span>
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
