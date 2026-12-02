import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl";

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-[#B5D9C2]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#178C83]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#178C83]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#19354D] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#526474] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
