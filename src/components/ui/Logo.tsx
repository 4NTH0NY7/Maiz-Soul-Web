import { cn } from "@/lib/cn";

/**
 * Logo oficial, versión monocromática horizontal (manual de marca, p. 4), vectorizado a SVG.
 * Se pinta como máscara para tomar el color del texto: verde maíz en la barra,
 * café en la firma del pie.
 */
const SRC = "/brand/logo-horizontal.svg";

export function Logo({
  className,
  label,
}: {
  className?: string;
  /** Texto accesible; omitir cuando el contenedor ya lo nombra. */
  label?: string;
}) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("block bg-current", className)}
      style={{
        aspectRatio: "2555 / 690",
        maskImage: `url(${SRC})`,
        WebkitMaskImage: `url(${SRC})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "left center",
        WebkitMaskPosition: "left center",
      }}
    />
  );
}
