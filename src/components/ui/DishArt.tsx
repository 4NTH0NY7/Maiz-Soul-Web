import type { SVGProps } from "react";
import type { DishArtKind } from "@/data/menu";

/**
 * Ilustraciones de línea por plato, con el mismo trazo del símbolo del maíz.
 * Sustituyen a la foto mientras no haya fotografía de producto.
 */
export function DishArt({ kind, ...props }: SVGProps<SVGSVGElement> & { kind: DishArtKind }) {
  return (
    <svg
      viewBox="0 0 140 110"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {kind === "corn-ribs" ? <CornRibs /> : null}
      {kind === "tequenos" ? <Tequenos /> : null}
      {kind === "arepa-plate" ? <ArepaPlate /> : null}
      {kind === "desgranado" ? <Desgranado /> : null}
    </svg>
  );
}

function Plate() {
  return <ellipse cx="70" cy="86" rx="58" ry="14" />;
}

/** Tres costillas de maíz apoyadas en el plato, con granos y queso. */
function CornRibs() {
  const rib = (dy: number, rot: number) => (
    <g transform={`rotate(${rot} 70 60) translate(0 ${dy})`}>
      <path d="M26 66 C 40 44, 76 34, 112 40 L 110 52 C 78 48, 46 56, 32 74 Z" />
      {[40, 54, 68, 82, 96].map((x, i) => (
        <circle key={x} cx={x} cy={58 - i * 3.4} r="2.6" fill="currentColor" stroke="none" />
      ))}
    </g>
  );
  return (
    <>
      <Plate />
      {rib(10, -4)}
      {rib(-6, 6)}
      <path d="M44 34 q6 -6 12 0 t12 0 t12 0" />
    </>
  );
}

/** Cuatro tequeños y un pote de salsa. */
function Tequenos() {
  return (
    <>
      <Plate />
      {[
        { x: 18, y: 58, r: -14 },
        { x: 26, y: 70, r: -6 },
        { x: 40, y: 46, r: -20 },
      ].map((t) => (
        <g key={`${t.x}-${t.y}`} transform={`rotate(${t.r} ${t.x + 32} ${t.y + 7})`}>
          <rect x={t.x} y={t.y} width="64" height="14" rx="7" />
          <path d={`M${t.x + 14} ${t.y} v14 M${t.x + 30} ${t.y} v14 M${t.x + 46} ${t.y} v14`} strokeWidth={2.5} />
        </g>
      ))}
      <path d="M96 66 h30 c0 12 -6 18 -15 18 s-15 -6 -15 -18 z" />
      <path d="M100 66 c4 -5 10 -5 22 0" strokeWidth={3} />
    </>
  );
}

/** Arepa abierta con relleno y aguacate, junto a las caraotas. */
function ArepaPlate() {
  return (
    <>
      <Plate />
      <ellipse cx="58" cy="62" rx="34" ry="20" />
      <path d="M26 60 C 40 52, 76 52, 90 60" />
      <path d="M32 58 q8 -10 16 -2 q8 -10 16 -2 q8 -10 16 -2" strokeWidth={3} />
      {[44, 58, 72].map((x) => (
        <circle key={x} cx={x} cy="72" r="1.8" fill="currentColor" stroke="none" />
      ))}
      <path d="M98 56 c10 -14 26 -8 22 6 c-3 10 -16 14 -22 -6 z" />
      <path d="M104 58 c6 -6 12 -4 12 2" strokeWidth={3} />
      <ellipse cx="108" cy="80" rx="12" ry="5" />
    </>
  );
}

/** Tazón de maíz desgranado con queso derretido por encima. */
function Desgranado() {
  return (
    <>
      <path d="M20 54 H120 C 118 82, 96 98, 70 98 C 44 98, 22 82, 20 54 Z" />
      {[
        [38, 48],
        [50, 44],
        [62, 46],
        [74, 42],
        [86, 46],
        [98, 44],
        [44, 38],
        [58, 36],
        [72, 34],
        [88, 37],
        [66, 26],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="5" ry="5.5" />
      ))}
      <path d="M32 54 c4 10 10 10 14 0 c4 10 10 10 14 0 c4 10 10 10 14 0 c4 10 10 10 14 0 c4 10 10 10 14 0" strokeWidth={3} />
    </>
  );
}
