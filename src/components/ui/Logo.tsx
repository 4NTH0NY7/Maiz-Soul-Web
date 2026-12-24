import { cn } from "@/lib/cn";
import { CornMark } from "./CornMark";

/**
 * Logotipo horizontal: símbolo + "MAÍZ SOUL / BY TÍA YAYA".
 * Versión tipográfica provisional; sustituir por el SVG oficial de la marca.
 */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <CornMark className={cn("text-maiz", compact ? "h-9 w-auto" : "h-12 w-auto")} strokeWidth={5} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display uppercase tracking-[-0.01em]", compact ? "text-[1.35rem]" : "text-[1.7rem]")}>
          Maíz Soul
        </span>
        <span className="mt-1 text-[0.75rem] tracking-[0.18em] uppercase">by Tía Yaya</span>
      </span>
    </span>
  );
}
