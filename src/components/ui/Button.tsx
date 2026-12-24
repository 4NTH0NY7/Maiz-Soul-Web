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
};

/** Enlace con aspecto de botón. La pulsación (scale .97) viene de la utilidad `press`. */
export function ButtonLink({ variant = "solid", className, children, ...props }: ButtonLinkProps) {
  const external = props.href?.startsWith("http");
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(
        "press inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[0.9375rem] font-medium tracking-[0.02em] select-none",
        variants[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
