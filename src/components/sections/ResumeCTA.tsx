import { Download, FileText } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { siteConfig } from "@/config/site";

export function ResumeCTA() {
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
            className="card-hover-light flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8 p-6 sm:p-10 lg:p-12 rounded-2xl"
            style={{
              background: "#ffffff",
              border: "1px solid rgba(17,17,20,0.08)",
            }}
          >
            {/* Left */}
            <div className="flex items-start gap-5">
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full shrink-0"
                style={{
                  border: "1px solid rgba(17,17,20,0.10)",
                  background: "#f5f5f2",
                }}
              >
                <FileText className="w-5 h-5" style={{ color: "#8e8e98" }} aria-hidden="true" />
              </div>
              <div>
                <p
                  className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-2"
                  style={{ color: "rgba(17,17,20,0.38)" }}
                  id="resume-heading"
                >
                  Curriculum Vitae
                </p>
                <h2 className="font-semibold text-xl sm:text-2xl tracking-tight leading-tight" style={{ color: "#111114" }}>
                  Download my Resume
                </h2>
                <p className="text-sm mt-1 leading-relaxed max-w-lg" style={{ color: "#4a4a52" }}>
                  A complete overview of my professional experience, engineering capabilities, and academic foundation.
                </p>
              </div>
            </div>

            {/* CTA — near-black pill */}
            <a
              href={siteConfig.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="btn-fill-light inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase shrink-0"
              aria-label="Download resume PDF"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </AnimateOnScroll>

        <p className="mt-4 font-mono text-[0.6rem] tracking-[0.1em] uppercase text-center" style={{ color: "rgba(17,17,20,0.30)" }}>
          Place your resume at <code style={{ color: "#8e8e98" }}>/public/resume.pdf</code> to enable direct download
        </p>
      </div>
    </section>
  );
}
