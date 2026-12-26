import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * solid / line: sobre papel. solid-light / line-light: sobre fondos oscuros.
 * Un solo botón sólido por bloque; el resto, en línea o como enlace de texto.
 */
type Variant = "solid" | "line" | "solid-light" | "line-light";

const variants: Record<Variant, string> = {
  solid: "bg-cafe text-paper hover:bg-maiz-deep",
  line: "text-cafe ring-1 ring-inset ring-cafe/35 hover:ring-cafe",
  "solid-light": "bg-crema text-ink hover:bg-paper",
  "line-light": "text-crema ring-1 ring-inset ring-crema/45 hover:ring-crema",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  /** Círculo con flecha al final del botón (acción principal). */
  arrow?: boolean;
};

/** Flecha diagonal en trazo fino, dibujada para el botón. */
export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

/** Enlace con aspecto de botón. La pulsación (scale .97) viene de la utilidad `press`. */
export function ButtonLink({ variant = "solid", className, children, arrow = false, ...props }: ButtonLinkProps) {
  const external = props.href?.startsWith("http");
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(
        "press group/btn inline-flex min-h-12 items-center justify-center gap-3 rounded-full text-[0.9375rem] font-medium tracking-[0.02em] select-none",
        arrow ? "py-1.5 pl-7 pr-1.5" : "px-7",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow ? (
        <span className="flex size-10 items-center justify-center rounded-full bg-paper text-ink">
          <ArrowIcon className="size-4 transition-transform duration-200 ease-(--ease-out) [@media(hover:hover)]:group-hover/btn:rotate-45" />
        </span>
      ) : null}
    </a>
  );
}
