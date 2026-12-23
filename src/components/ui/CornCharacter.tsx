import type { SVGProps } from "react";

export type CornMood = "sonrisa" | "guino" | "tranquilo";

/**
 * Los maíces con expresiones de los paneles de luz del salón.
 * Ilustración de línea en un solo color (currentColor).
 */
export function CornCharacter({ mood = "sonrisa", ...props }: SVGProps<SVGSVGElement> & { mood?: CornMood }) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {/* mazorca */}
      <path d="M38 78 C 34 40, 50 22, 62 22 C 76 22, 88 40, 84 78" />
      {/* hojas */}
      <path d="M24 30 L 32 48" />
      <path d="M98 26 L 88 46" />
      <path d="M30 94 C 18 92, 12 98, 10 106 C 22 100, 30 102, 40 108" />
      <path d="M38 78 C 40 112, 48 130, 58 140" />
      <path d="M84 78 C 84 112, 74 132, 62 140" />
      <path d="M60 140 C 58 118, 70 92, 92 60" />
      {/* base */}
      <path d="M50 142 h22 v6 a6 6 0 0 1 -6 6 h-10 a6 6 0 0 1 -6 -6 z" />
      {/* cara */}
      {mood === "sonrisa" ? (
        <>
          <path d="M48 50 q4 -5 8 0" />
          <path d="M66 50 q4 -5 8 0" />
          <path d="M52 62 q9 8 18 0" />
        </>
      ) : null}
      {mood === "guino" ? (
        <>
          <circle cx="52" cy="50" r="1.6" fill="currentColor" />
          <path d="M65 50 h9" />
          <path d="M53 62 q8 6 16 0" />
        </>
      ) : null}
      {mood === "tranquilo" ? (
        <>
          <circle cx="52" cy="50" r="1.6" fill="currentColor" />
          <circle cx="70" cy="50" r="1.6" fill="currentColor" />
          <path d="M56 62 q5 3 10 0" />
        </>
      ) : null}
      {/* pecas de grano */}
      <circle cx="46" cy="36" r="1.2" fill="currentColor" />
      <circle cx="76" cy="34" r="1.2" fill="currentColor" />
      <circle cx="80" cy="66" r="1.2" fill="currentColor" />
    </svg>
  );
}
