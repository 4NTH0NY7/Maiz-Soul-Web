import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "arepa" | "crema" | "ghost-light" | "ghost-dark" | "maiz";

const variants: Record<Variant, string> = {
  arepa: "bg-arepa text-ink hover:bg-[#f5cb8b]",
  crema: "bg-crema text-ink hover:bg-crema-soft",
  maiz: "bg-maiz text-crema hover:bg-maiz-deep",
  "ghost-light": "text-crema ring-[1.5px] ring-inset ring-crema/70 hover:bg-crema/10",
  "ghost-dark": "text-ink ring-1 ring-inset ring-ink/30 hover:bg-ink/5",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode;
};

/** Enlace con aspecto de botón. La pulsación (scale .97) viene de la utilidad `press`. */
export function ButtonLink({ variant = "arepa", className, children, icon, ...props }: ButtonLinkProps) {
  const external = props.href?.startsWith("http");
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={cn(
        "press inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[1.0625rem] font-medium tracking-[0.005em] select-none",
        variants[variant],
        className,
      )}
    >
      {children}
      {icon ? <span aria-hidden className="-mr-1 flex size-5 items-center justify-center">{icon}</span> : null}
    </a>
  );
}
