/**
 * Geometría del símbolo del maíz (redibujo provisional del logo, viewBox 0 0 120 210).
 * La comparten CornMark (estático) y CornDraw (se dibuja con el scroll).
 */

export const CORN_VIEWBOX = "0 0 120 210";

export const cornKernels = [
  { cx: 51, cy: 18, rx: 7, ry: 8 },
  { cx: 69, cy: 18, rx: 7, ry: 8 },
  { cx: 40, cy: 37, rx: 7, ry: 8.5 },
  { cx: 60, cy: 36, rx: 7.5, ry: 8.5 },
  { cx: 80, cy: 37, rx: 7, ry: 8.5 },
  { cx: 42, cy: 57, rx: 7, ry: 8 },
  { cx: 60, cy: 57, rx: 7.5, ry: 8.5 },
  { cx: 78, cy: 57, rx: 7, ry: 8 },
  { cx: 60, cy: 79, rx: 10, ry: 9 },
] as const;

/** Trazos en el orden en que se dibujan: hojas exteriores, interior, hoja frontal, base. */
export const cornStrokes = [
  "M26 60 C 20 112, 28 160, 49 186",
  "M94 60 C 100 112, 92 160, 71 186",
  "M36 92 C 38 132, 46 158, 58 174",
  "M49 184 C 50 148, 66 118, 88 100",
  "M58 150 C 66 136, 74 128, 84 124",
  "M50 184 H70 A8 8 0 0 1 78 192 A8 8 0 0 1 70 200 H50 A8 8 0 0 1 42 192 A8 8 0 0 1 50 184 Z",
] as const;
