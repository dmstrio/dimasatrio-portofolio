interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
  id,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col ${isCenter ? "items-center text-center" : "items-start"} mb-12 sm:mb-16 lg:mb-20 ${className}`}
    >
      <p className="mono-label mb-4">{label}</p>
      <div className={`flex ${isCenter ? "flex-col items-center" : "flex-col sm:flex-row sm:items-end sm:justify-between"} gap-4 w-full`}>
        <h2 id={id} className="text-[clamp(2rem,4.5vw,3rem)] font-semibold uppercase tracking-tight leading-none text-foreground">
          {title}
        </h2>
        {description && (
          <p className={`text-sm text-foreground-muted leading-relaxed ${isCenter ? "max-w-lg" : "sm:max-w-xs sm:text-right"}`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
