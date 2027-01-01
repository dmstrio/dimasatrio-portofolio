import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? "dimassatrio";

export function GitHubSection() {
  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      style={{
        background: "#f5f5f2",
        borderTop: "1px solid rgba(17,17,20,0.08)",
      }}
    >
      <div className="section-container section-padding">
        <AnimateOnScroll>
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">
            {/* Left */}
            <div>
              <p
                className="font-mono text-[0.625rem] tracking-[0.24em] uppercase mb-4"
                style={{ color: "rgba(17,17,20,0.38)" }}
              >
                Development activity
              </p>
              <h2
                id="github-heading"
                className="text-[clamp(1.8rem,4vw,3rem)] font-semibold uppercase tracking-tight leading-none mb-6"
                style={{ color: "#111114" }}
              >
                GitHub
              </h2>
              <p className="text-sm sm:text-base leading-relaxed max-w-lg mb-8 text-justify" style={{ color: "#4a4a52" }}>
                Most of my project work lives in private repositories. You can explore my public repositories and development activity on GitHub.
              </p>
              {/* CTA — near-black pill, CSS hover class */}
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fill-light inline-flex items-center gap-2 px-6 py-3 rounded-full font-mono text-[0.65rem] font-semibold tracking-[0.12em] uppercase"
                aria-label={`View ${GITHUB_USERNAME} on GitHub`}
              >
                <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                @{GITHUB_USERNAME}
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            {/* Right — Contribution visualization */}
            <div
              className="hidden lg:flex flex-col gap-3 p-8 rounded-2xl min-w-[280px]"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(17,17,20,0.10)",
              }}
              aria-hidden="true"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span style={{ color: "#8e8e98" }}>
                  <GithubIcon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs tracking-[0.08em]" style={{ color: "#8e8e98" }}>
                  @{GITHUB_USERNAME}
                </span>
              </div>
              {/* Contribution grid — dark on light */}
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 84 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3.5 h-3.5 rounded-[3px]"
                    style={{
                      background:
                        (i * 7) % 5 === 0 || (i * 3) % 4 === 0
                          ? `rgba(17, 17, 20, ${((i % 4) * 0.12 + 0.08).toFixed(2)})`
                          : "rgba(17, 17, 20, 0.04)",
                    }}
                  />
                ))}
              </div>
              <p
                className="font-mono text-[0.55rem] tracking-[0.12em] uppercase mt-2 flex items-center justify-between"
                style={{ color: "#8e8e98" }}
              >
                <span>Public activity</span>
                <span style={{ color: "#aeb8b0" }}>Active</span>
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
