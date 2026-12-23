"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { CornCharacter, type CornMood } from "@/components/ui/CornCharacter";
import { CORN_VIEWBOX, cornKernels, cornStrokes } from "@/components/ui/corn-geometry";
import { useMediaQuery } from "@/lib/media";

/*
 * Momento central (scroll-craft): el maíz de la marca se dibuja en línea continua
 * con el scroll, los granos se llenan de amarillo arepa y se encienden, uno a uno,
 * los tres paneles de luz del salón.
 *
 * Escritorio: escenario fijo (sticky) de ~2.6 pantallas; el progreso es el del scroll.
 * Móvil: sin fijar (no cabría en 100svh); dibuja mientras la sección cruza la pantalla.
 * Reducir movimiento: todo dibujado y encendido desde el inicio, sin altura extra.
 */

type Range = readonly [number, number];

const R = {
  p1: [0.14, 0.24],
  strokes: [0.12, 0.42],
  kernels: [0.32, 0.5],
  fill: [0.46, 0.6],
  p2: [0.5, 0.6],
  panels: [
    [0.62, 0.72],
    [0.72, 0.82],
    [0.82, 0.92],
  ],
  caption: [0.88, 0.96],
} as const;

/** Reparte un rango entre n piezas que se solapan un poco. */
function stagger(range: Range, i: number, n: number): Range {
  const [a, b] = range;
  const step = (b - a) / n;
  return [a + step * i, Math.min(b, a + step * (i + 1.6))];
}

function useFade(p: MotionValue<number>, range: Range) {
  const opacity = useTransform(p, range as unknown as number[], [0, 1], { clamp: true });
  const y = useTransform(p, range as unknown as number[], [14, 0], { clamp: true });
  return { opacity, y };
}

function DrawPath({ p, d, range }: { p: MotionValue<number>; d: string; range: Range }) {
  const pathLength = useTransform(p, range as unknown as number[], [0, 1], { clamp: true });
  // Con remate redondo, un trazo de longitud 0 pinta un punto: se oculta hasta que empieza.
  const opacity = useTransform(pathLength, [0, 0.02], [0, 1]);
  return <motion.path data-draw data-reveal d={d} style={{ pathLength, opacity }} />;
}

function DrawKernel({
  p,
  k,
  draw,
  fill,
}: {
  p: MotionValue<number>;
  k: (typeof cornKernels)[number];
  draw: Range;
  fill: Range;
}) {
  const pathLength = useTransform(p, draw as unknown as number[], [0, 1], { clamp: true });
  const fillOpacity = useTransform(p, fill as unknown as number[], [0, 1], { clamp: true });
  const opacity = useTransform(pathLength, [0, 0.02], [0, 1]);
  return (
    <motion.ellipse data-draw data-reveal {...k} fill="var(--color-arepa)" style={{ pathLength, fillOpacity, opacity }} />
  );
}

function CornDraw({ p, className }: { p: MotionValue<number>; className?: string }) {
  return (
    <svg
      viewBox={CORN_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {cornStrokes.map((d, i) => (
        <DrawPath key={d} p={p} d={d} range={stagger(R.strokes, i, cornStrokes.length)} />
      ))}
      {cornKernels.map((k, i) => (
        <DrawKernel
          key={`${k.cx}-${k.cy}`}
          p={p}
          k={k}
          draw={stagger(R.kernels, i, cornKernels.length)}
          fill={stagger(R.fill, i, cornKernels.length)}
        />
      ))}
    </svg>
  );
}

function LitPanel({ p, range, mood }: { p: MotionValue<number>; range: Range; mood: CornMood }) {
  const lit = useTransform(p, range as unknown as number[], [0, 1], { clamp: true });
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-[#2f3a1c] ring-[6px] ring-inset ring-[#46552a]">
      <div className="absolute inset-0 flex items-center justify-center">
        <CornCharacter mood={mood} className="h-[66%] w-auto text-crema/20" />
      </div>
      <motion.div
        style={{ opacity: lit }}
        className="absolute inset-0 flex items-center justify-center bg-[#fff6e1] ring-[6px] ring-inset ring-[#eadfc9]"
      >
        <CornCharacter mood={mood} className="h-[66%] w-auto text-maiz" />
      </motion.div>
    </div>
  );
}

type AlmaStageProps = { title: string; p1: string; p2: string; caption: string };

export function AlmaStage({ title, p1, p2, caption }: AlmaStageProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const mode: "still" | "pinned" | "flow" = reduce ? "still" : wide ? "pinned" : "flow";

  const pinned = useScroll({ target: ref, offset: ["start start", "end end"] });
  const flow = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });

  // Un solo valor de progreso para todo el escenario, alimentado por la fuente activa.
  const p = useMotionValue(0);
  useMotionValueEvent(pinned.scrollYProgress, "change", (v) => mode === "pinned" && p.set(v));
  useMotionValueEvent(flow.scrollYProgress, "change", (v) => mode === "flow" && p.set(v));
  useEffect(() => {
    if (mode === "still") p.set(1);
    else p.set(mode === "pinned" ? pinned.scrollYProgress.get() : flow.scrollYProgress.get());
  }, [mode, p, pinned.scrollYProgress, flow.scrollYProgress]);

  const t1 = useFade(p, R.p1);
  const t2 = useFade(p, R.p2);
  const cap = useFade(p, R.caption);
  const moods: CornMood[] = ["sonrisa", "guino", "tranquilo"];

  return (
    <section
      ref={ref}
      id="alma"
      aria-labelledby="alma-titulo"
      className="relative bg-crema-soft md:h-[260vh] motion-reduce:md:h-auto"
    >
      <div className="py-24 md:sticky md:top-0 md:flex md:h-svh md:items-center md:py-0 motion-reduce:md:static motion-reduce:md:h-auto motion-reduce:md:py-32">
        <Container className="grid gap-x-16 gap-y-8 md:grid-cols-[1fr_0.85fr] md:items-center">
          <h2 id="alma-titulo" className="text-title text-maiz md:col-start-1">
            {title}
          </h2>

          <motion.p
            data-reveal
            style={t1}
            className="max-w-[44ch] text-[1.1875rem] leading-relaxed text-ink/90 md:col-start-1"
          >
            {p1}
          </motion.p>

          <CornDraw
            p={p}
            className="h-64 w-auto justify-self-center text-maiz sm:h-80 md:col-start-2 md:row-span-4 md:row-start-1 md:h-[min(72svh,40rem)]"
          />

          <motion.p
            data-reveal
            style={t2}
            className="max-w-[44ch] font-display text-[1.625rem] leading-snug text-cafe md:col-start-1"
          >
            {p2}
          </motion.p>

          <figure className="flex max-w-lg flex-col gap-3 md:col-start-1">
            <div className="grid grid-cols-3 gap-3 rounded-[16px] bg-maiz-deep p-3">
              {moods.map((m, i) => (
                <LitPanel key={m} p={p} range={R.panels[i]} mood={m} />
              ))}
            </div>
            <motion.figcaption data-reveal style={cap} className="text-[0.9375rem] text-ink/75">
              {caption}
            </motion.figcaption>
          </figure>
        </Container>
      </div>
    </section>
  );
}
