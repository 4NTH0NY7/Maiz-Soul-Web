import type { SVGProps } from "react";
import { CORN_VIEWBOX, cornKernels, cornStrokes } from "./corn-geometry";

/**
 * Símbolo del maíz en línea continua (redibujo provisional del logo).
 * Reemplazar por el SVG oficial cuando esté disponible.
 */
export function CornMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox={CORN_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {cornKernels.map((k) => (
        <ellipse key={`${k.cx}-${k.cy}`} {...k} />
      ))}
      {cornStrokes.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
