"use client";

import { useState, useEffect } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        const currentProgress = Math.min(1, Math.max(0, scrollY / docHeight));
        setProgress(currentProgress);
        setIsVisible(scrollY > 15);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollProgress();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[60] pointer-events-none transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div
        className="h-[2.5px] w-full origin-left will-change-transform"
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: "0 0",
          background: "linear-gradient(90deg, #8b7355 0%, #c8aa6e 60%, #111114 100%)",
          boxShadow: "0 0 8px rgba(200, 170, 110, 0.5)",
        }}
      />
    </div>
  );
}
