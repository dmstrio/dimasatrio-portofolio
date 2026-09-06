"use client";

import { useState, useEffect, useMemo } from "react";
import { X, Download, ExternalLink, Search, FileText, Award, CheckCircle2 } from "lucide-react";
import { transcriptData, CourseGrade } from "@/data/transcript";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export function TranscriptModal({ isOpen, onClose }: Props) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"pdf" | "table">("pdf");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState<string>("ALL");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const filteredCourses = useMemo(() => {
    return transcriptData.courses.filter((course) => {
      const matchSearch =
        course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchGrade = selectedGrade === "ALL" || course.grade === selectedGrade;
      return matchSearch && matchGrade;
    });
  }, [searchQuery, selectedGrade]);

  const gradeCounts = useMemo(() => {
    const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    transcriptData.courses.forEach((c) => {
      if (c.grade in counts) {
        counts[c.grade as keyof typeof counts]++;
      }
    });
    return counts;
  }, []);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="transcript-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden animate-fade-in"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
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
                background: "rgba(217, 119, 6, 0.12)",
                color: "#f59e0b",
                border: "1px solid rgba(217, 119, 6, 0.25)",
              }}
            >
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2
                  id="transcript-modal-title"
                  className="font-serif italic text-xl sm:text-2xl font-normal leading-tight tracking-tight text-white"
                >
                  {language === "id" ? "Transkrip Nilai Akademik" : "Academic Transcript"}
                </h2>
                <span
                  className="px-2.5 py-0.5 rounded-full font-mono text-[0.62rem] font-bold tracking-wider uppercase"
                  style={{
                    background: "rgba(217, 119, 6, 0.15)",
                    color: "#f59e0b",
                    border: "1px solid rgba(217, 119, 6, 0.3)",
                  }}
                >
                  ★ {transcriptData.honor} • IPK {transcriptData.gpa.toFixed(2)}
                </span>
              </div>
              <p className="font-mono text-xs text-white/50 tracking-wide">
                {transcriptData.studentName} · NIM {transcriptData.nim} · {transcriptData.major}
              </p>
            </div>
          </div>

          {/* Actions & Close */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {/* Download Button */}
            <a
              href={transcriptData.pdfPath}
              download="Transkrip-Nilai-Dimas-Satrio-Nugroho.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[0.68rem] font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
              style={{
                background: "rgba(255, 255, 255, 0.10)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.15)",
              }}
              title={language === "id" ? "Unduh file PDF transkrip" : "Download transcript PDF"}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === "id" ? "Unduh PDF" : "Download PDF"}</span>
            </a>

            {/* Open in New Tab */}
            <a
              href={transcriptData.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center p-2 rounded-full transition-colors duration-200"
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                color: "rgba(255, 255, 255, 0.70)",
              }}
              title={language === "id" ? "Buka PDF di tab baru" : "Open PDF in new tab"}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center p-2 rounded-full transition-all duration-200 cursor-pointer hover:bg-white/10 hover:text-white"
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                color: "rgba(255, 255, 255, 0.70)",
              }}
              aria-label="Close transcript modal"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tab Selector & Stats Strip */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 border-b shrink-0 text-xs font-mono"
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
              onClick={() => setActiveTab("table")}
              className={`px-3 py-1.5 rounded-lg text-[0.68rem] tracking-wider uppercase font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "table"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {language === "id" ? "Tabel Nilai (59 MK)" : "Course Grades (59)"}
            </button>
          </div>

          {/* Quick Academic Summary */}
          <div className="flex items-center gap-4 text-white/70">
            <span className="hidden sm:inline">
              <strong className="text-white">146</strong> {language === "id" ? "Total SKS" : "Total Credits"}
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:inline">
              <strong className="text-white">522.00</strong> {language === "id" ? "Total Mutu" : "Total Quality Points"}
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{language === "id" ? "Skripsi Nilai A (24 Mutu)" : "Thesis Grade A"}</span>
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto min-h-[50vh] max-h-[70vh] p-4 sm:p-6">
          {activeTab === "pdf" ? (
            /* PDF Document Viewer */
            <div className="w-full h-full min-h-[62vh] rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex flex-col">
              <iframe
                src={`${transcriptData.pdfPath}#toolbar=1&navpanes=0`}
                className="w-full h-[62vh] border-0"
                title="Academic Transcript PDF Viewer"
              />
              <div className="p-3 bg-[#111114] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-white/60">
                <span>
                  {language === "id"
                    ? "Menampilkan dokumen resmi Transkrip Nilai Sementara Universitas Pamulang"
                    : "Displaying official Universitas Pamulang academic transcript document"}
                </span>
                <a
                  href={transcriptData.pdfPath}
                  download="Transkrip-Nilai-Dimas-Satrio-Nugroho.pdf"
                  className="text-amber-400 hover:underline inline-flex items-center gap-1"
                >
                  <Download className="w-3 h-3" />
                  {language === "id" ? "Unduh file jika viewer tidak muncul" : "Download if viewer doesn't load"}
                </a>
              </div>
            </div>
          ) : (
            /* Interactive Course Table */
            <div className="flex flex-col gap-4">
              {/* Filter & Search Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Search box */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      language === "id"
                        ? "Cari nama mata kuliah atau kode..."
                        : "Search course name or code..."
                    }
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400/60"
                  />
                </div>

                {/* Grade Filter Badges */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs font-mono">
                  {(["ALL", "A", "B", "C", "D"] as const).map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setSelectedGrade(grade)}
                      className={`px-3 py-1.5 rounded-lg tracking-wider uppercase font-semibold transition-all duration-200 cursor-pointer ${
                        selectedGrade === grade
                          ? "bg-amber-400 text-black font-bold"
                          : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {grade === "ALL"
                        ? language === "id"
                          ? "Semua"
                          : "All"
                        : `${grade} (${gradeCounts[grade as keyof typeof gradeCounts] || 0})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div className="rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-white/50 text-[0.65rem] tracking-wider uppercase">
                        <th className="py-3 px-3 text-center w-12">No</th>
                        <th className="py-3 px-3 w-28">Kode MK</th>
                        <th className="py-3 px-4">Nama Mata Kuliah</th>
                        <th className="py-3 px-3 text-center w-16">SKS</th>
                        <th className="py-3 px-3 text-center w-16">Nilai</th>
                        <th className="py-3 px-4 text-right w-20">Mutu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {filteredCourses.map((c) => (
                        <tr
                          key={c.no}
                          className="hover:bg-white/[0.04] transition-colors duration-150"
                        >
                          <td className="py-2.5 px-3 text-center text-white/40">{c.no}</td>
                          <td className="py-2.5 px-3 text-white/60 font-semibold">{c.code}</td>
                          <td className="py-2.5 px-4 font-sans text-sm text-white font-medium">
                            {c.name}
                          </td>
                          <td className="py-2.5 px-3 text-center text-white/70">{c.sks}</td>
                          <td className="py-2.5 px-3 text-center">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[0.7rem] font-bold ${
                                c.grade === "A"
                                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                  : c.grade === "B"
                                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                                  : c.grade === "C"
                                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                  : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                              }`}
                            >
                              {c.grade}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right text-white/80 font-bold">
                            {c.mutu.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredCourses.length === 0 && (
                  <div className="py-12 text-center text-white/40 text-sm">
                    {language === "id"
                      ? "Tidak ada mata kuliah yang cocok dengan pencarian."
                      : "No courses matched your search query."}
                  </div>
                )}
              </div>

              {/* Sign-off Info */}
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-white/60">
                <div>
                  <p className="font-semibold text-white">
                    {transcriptData.institution} · {transcriptData.faculty}
                  </p>
                  <p className="text-white/40 text-[0.68rem] mt-0.5">
                    {transcriptData.date} · Ketua Program Studi: {transcriptData.headOfDepartment} (NIDN: {transcriptData.nidn})
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-amber-400 font-bold text-sm">
                    IPK Kumulatif: {transcriptData.gpa.toFixed(2)}
                  </span>
                  <span className="text-white/40 block text-[0.68rem]">
                    Predikat: {transcriptData.honor}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
