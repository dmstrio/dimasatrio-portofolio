"use client";

import { useState, useEffect } from "react";
import {
  X,
  Download,
  ExternalLink,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useResumeModal } from "@/context/ResumeModalContext";
import { siteConfig } from "@/config/site";

export function ResumeModal() {
  const { isOpen, closeResumeModal } = useResumeModal();
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"pdf" | "text">("pdf");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeResumeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeResumeModal]);

  if (!isOpen) return null;

  const experiences = [
    {
      role: "Mentor",
      company: "DevNest Program Organizer",
      period: "Jul 2025 - Sekarang",
      bullets: [
        "Membimbing peserta dalam pengembangan aplikasi web dan mobile berbasis proyek serta membantu proses debugging dan pengujian.",
        "Mendampingi penyelesaian masalah teknis dengan menerapkan analisis masalah, pemecahan masalah, dan manajemen waktu.",
      ],
    },
    {
      role: "Freelance Web & Mobile Developer",
      company: "Self-Employed / Freelance",
      period: "Jan 2023 - Sekarang",
      bullets: [
        "Mengembangkan 7+ aplikasi web dan mobile menggunakan Laravel, PHP, Flutter, MySQL, dan REST API.",
        "Menangani pengembangan end-to-end meliputi perancangan basis data, pengembangan fitur, pengujian, penerapan, konfigurasi server, dan pemeliharaan sistem.",
      ],
    },
    {
      role: "Podcast Technical & Audio Engineer",
      company: "Universitas Pamulang - Pamulang",
      period: "Jan 2024 - Apr 2025",
      bullets: [
        "Mengelola sistem audio menggunakan mixer, mikrofon, audio interface, dan OBS Studio untuk kebutuhan produksi.",
        "Menangani kebutuhan teknis produksi mulai dari pra-produksi, produksi, hingga pascaproduksi.",
      ],
    },
    {
      role: "Web Developer",
      company: "PT Multi Akses Jaya - Cisauk, Tangerang",
      period: "Mar 2025 - Jun 2025",
      bullets: [
        "Mengembangkan 1 portal web perusahaan dan katalog produk digital menggunakan WordPress, PHP, JavaScript, HTML5, CSS3, dan Elementor.",
        "Mengimplementasikan website responsif dalam 2 bahasa serta melakukan pengujian kompatibilitas peramban, optimasi kinerja, keamanan, dan mesin pencari.",
      ],
    },
    {
      role: "Asisten Laboratorium Teknik Informatika",
      company: "Universitas Pamulang - Pamulang",
      period: "Aug 2023 - Jun 2026",
      bullets: [
        "Memberikan asistensi praktikum serta troubleshooting perangkat dan software.",
        "Mendukung pelatihan dan workshop peningkatan skill teknis mahasiswa.",
      ],
    },
  ];

  const certifications = [
    "Sertifikasi Kompetensi Programmer BNSP (Kompeten)",
    "ACA Cloud Computing — Alibaba Cloud",
    "Pelatihan Generative AI & Model Studio",
    "Pelatihan Public Speaking & MC Profesional",
    "Seminar Nasional Teknologi Informasi",
    "3 Besar Proposal Terbaik Tingkat Program Studi",
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden animate-fade-in"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={closeResumeModal}
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div
        data-lenis-prevent
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl z-10"
        style={{
          background: "#16161a",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          color: "#f4f4f1",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 border-b shrink-0"
          style={{
            borderColor: "rgba(255, 255, 255, 0.08)",
            background: "#111114",
          }}
        >
          {/* Title & Metadata */}
          <div className="flex items-start gap-3.5">
            <div
              className="p-2.5 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: "rgba(174, 184, 176, 0.12)",
                color: "#aeb8b0",
                border: "1px solid rgba(174, 184, 176, 0.25)",
              }}
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2
                  id="resume-modal-title"
                  className="font-serif italic text-xl sm:text-2xl font-normal leading-tight tracking-tight text-white"
                >
                  Curriculum Vitae / Resume
                </h2>
                <span
                  className="px-2.5 py-0.5 rounded-full font-mono text-[0.6rem] font-bold tracking-wider uppercase"
                  style={{
                    background: "rgba(34, 197, 94, 0.15)",
                    color: "#4ade80",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                  }}
                >
                  ATS Friendly PDF
                </span>
              </div>
              <p className="font-mono text-xs text-white/50 tracking-wide">
                Dimas Satrio Nugroho · Web Developer & Systems Engineer
              </p>
            </div>
          </div>

          {/* Actions & Close */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {/* Direct Download Button */}
            <a
              href={siteConfig.resume.path}
              download="cv-dimas-satrio-nugroho.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[0.68rem] font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-sm"
              style={{
                background: "#f4f4f1",
                color: "#111114",
                border: "1px solid #f4f4f1",
              }}
              title={language === "id" ? "Unduh file PDF resume" : "Download resume PDF"}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === "id" ? "Unduh PDF" : "Download PDF"}</span>
            </a>

            {/* Open in New Tab Button */}
            <a
              href={siteConfig.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              title={language === "id" ? "Buka di tab baru" : "Open in new tab"}
              aria-label="Open PDF in new tab"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            {/* Close Button */}
            <button
              type="button"
              onClick={closeResumeModal}
              className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tab & Controls Bar */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-3 border-b shrink-0 text-xs font-mono"
          style={{
            borderColor: "rgba(255, 255, 255, 0.06)",
            background: "#141417",
          }}
        >
          {/* Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab("pdf")}
              className={`px-3 py-1.5 rounded-lg text-[0.68rem] tracking-wider uppercase font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "pdf"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {language === "id" ? "Dokumen Asli (PDF)" : "Original Document (PDF)"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("text")}
              className={`px-3 py-1.5 rounded-lg text-[0.68rem] tracking-wider uppercase font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "text"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {language === "id" ? "Teks & Struktur ATS" : "ATS Interactive View"}
            </button>
          </div>

          {/* Document Details */}
          <div className="flex items-center gap-4 text-white/60 text-xs">
            <span className="hidden sm:inline">
              <strong className="text-white">2</strong> {language === "id" ? "Halaman" : "Pages"}
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:inline">
              <strong className="text-white">478 KB</strong> PDF
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{language === "id" ? "Terverifikasi ATS" : "ATS Verified"}</span>
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto min-h-[50vh] max-h-[70vh] p-4 sm:p-6">
          {activeTab === "pdf" ? (
            /* PDF Document Viewer */
            <div className="w-full h-full min-h-[62vh] rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex flex-col">
              <iframe
                src={`${siteConfig.resume.path}#toolbar=1&navpanes=0`}
                className="w-full h-[62vh] border-0"
                title="Curriculum Vitae PDF Viewer"
              />
              <div className="p-3 bg-[#111114] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-white/60">
                <span>
                  {language === "id"
                    ? "Menampilkan dokumen resmi Curriculum Vitae Dimas Satrio Nugroho"
                    : "Displaying official Curriculum Vitae document of Dimas Satrio Nugroho"}
                </span>
                <a
                  href={siteConfig.resume.path}
                  download="cv-dimas-satrio-nugroho.pdf"
                  className="text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  {language === "id" ? "Klik di sini jika ingin mengunduh berkas" : "Click here to download file directly"}
                </a>
              </div>
            </div>
          ) : (
            /* Interactive ATS Text View */
            <div className="space-y-6 max-w-4xl mx-auto">
              {/* Header Info */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <h3 className="text-2xl font-bold tracking-tight text-white mb-2">DIMAS SATRIO NUGROHO</h3>
                <p className="font-mono text-xs text-white/60 mb-4">
                  0812 8973 5906 · dimasais240@gmail.com · linkedin.com/in/dimas-satrio-nugroho · dimasatrio.net
                </p>
                <p className="text-sm text-white/80 leading-relaxed">
                  Lulusan Teknik Informatika dengan minat pada pengembangan perangkat lunak. Berpengalaman mengembangkan
                  aplikasi web dan mobile, troubleshooting, serta bekerja dalam tim. Teliti, adaptif, dan memiliki kemampuan
                  problem solving yang baik.
                </p>
              </div>

              {/* Pengalaman Kerja */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-5">
                <div className="flex items-center gap-2 text-white font-semibold text-base border-b border-white/10 pb-3">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  <h4>Pengalaman Kerja</h4>
                </div>
                <div className="space-y-5">
                  {experiences.map((exp, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                          <p className="font-semibold text-white text-sm">{exp.role}</p>
                          <p className="text-xs text-white/60">{exp.company}</p>
                        </div>
                        <span className="font-mono text-xs text-white/40">{exp.period}</span>
                      </div>
                      <ul className="list-disc list-inside text-xs text-white/70 space-y-1 pl-1">
                        {exp.bullets.map((b, bi) => (
                          <li key={bi} className="leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pendidikan */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-white font-semibold text-base border-b border-white/10 pb-3">
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                  <h4>Pendidikan</h4>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <p className="font-semibold text-white text-sm">Universitas Pamulang - Tangerang Selatan</p>
                    <p className="text-xs text-white/60">Sarjana Teknik Informatika (S1), IPK 3.63 / 4.00</p>
                  </div>
                  <span className="font-mono text-xs text-white/40">Jul 2022 - Feb 2026</span>
                </div>
                <ul className="list-disc list-inside text-xs text-white/70 space-y-1 pl-1 pt-1">
                  <li>Menyelesaikan pendidikan S1 Teknik Informatika dengan IPK 3,63/4,00.</li>
                  <li>Masuk 3 Besar Proposal Terbaik Tingkat Program Studi melalui proposal proyek kemitraan mahasiswa.</li>
                  <li>Aktif mengikuti kegiatan akademik dan pengembangan keterampilan di bidang teknologi informasi.</li>
                </ul>
              </div>

              {/* Proyek & Kemampuan */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-white font-semibold text-base border-b border-white/10 pb-3">
                  <Code2 className="w-4 h-4 text-sky-400" />
                  <h4>Proyek & Kemampuan</h4>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-semibold text-white">Proyek: </span>
                    <span className="text-white/70">
                      BS-Finance · Multi Akses Jaya Corporate Web Portal · SIDiJAD Information System · MobileApp Workstation · Sistem Faktur Penjualan
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-white">Kemampuan Teknis: </span>
                    <span className="text-white/70 font-mono">
                      Laravel · PHP · JavaScript · HTML5 · CSS3 · Flutter · Dart · REST API · MySQL · PostgreSQL · Bootstrap · Tailwind CSS · WordPress · Git · GitHub · OBS STUDIO
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-white">Kemampuan Nonteknis: </span>
                    <span className="text-white/70">
                      Problem Solving · Critical Thinking · Communication · Teamwork · Leadership · Time Management · Adaptability
                    </span>
                  </div>
                </div>
              </div>

              {/* Sertifikasi & Pencapaian */}
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-white font-semibold text-base border-b border-white/10 pb-3">
                  <Award className="w-4 h-4 text-purple-400" />
                  <h4>Sertifikasi & Pencapaian</h4>
                </div>
                <ul className="grid sm:grid-cols-2 gap-2 text-xs text-white/80">
                  {certifications.map((c, ci) => (
                    <li key={ci} className="flex items-start gap-2 bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTA */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-t shrink-0"
          style={{
            borderColor: "rgba(255, 255, 255, 0.08)",
            background: "#111114",
          }}
        >
          <div className="flex items-center gap-2 text-xs text-white/50 font-mono">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>
              {language === "id"
                ? "Berkas PDF siap unduh langsung atau dapat dilihat secara daring"
                : "PDF file ready for direct download or online view"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={closeResumeModal}
              className="px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              {language === "id" ? "Tutup" : "Close"}
            </button>
            <a
              href={siteConfig.resume.path}
              download="cv-dimas-satrio-nugroho.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-md cursor-pointer"
              style={{
                background: "#f4f4f1",
                color: "#111114",
                border: "1px solid #f4f4f1",
              }}
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === "id" ? "Unduh Resume (PDF)" : "Download Resume (PDF)"}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
