"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { KernelArt } from "@/components/ui/KernelArt";
import { cn } from "@/lib/cn";

/*
 * Granos de maíz que salen de la portada y caen por toda la página mientras se baja, hasta el pie.
 * En la portada todos van por delante de textos y fotos; al bajar, unos siguen por delante ("front")
 * y otros pasan por detrás ("back"): por eso las secciones de la portada no pintan fondo propio
 * y dejan ver el color del body.
 *
 * Dos tiempos:
 * 1. La erupción no depende de cuánto se baja: en cuanto se empieza a scrollear, cada grano sale disparado
 *    hacia arriba (con su propio retraso, para que no salten a la vez como un mecanismo), frena en lo alto
 *    y cae hasta su franja de la pantalla abriéndose a su carril. Se completa aunque se deje de scrollear,
 *    así ningún grano se queda parado a medio vuelo. Al volver arriba del todo, regresan a la portada.
 * 2. Desde su franja, la bajada por la pantalla sí acompaña al scroll, hasta apagarse antes del café.
 * Además flotan siempre un poco (.kernel-float en globals.css), para que nunca se vean congelados.
 *
 * Arrancan donde estaban en la portada: x/y en % del escenario de los platos ([data-kernel-stage]).
 * Terminan cerca del final: `end` = [x en fracción del ancho, px desde abajo].
 * s = ancho en px, r = giro inicial, d = profundidad (más d, más flota), blur = barrido de movimiento,
 * soft = desenfoque en px (los del centro, como fuera de foco), band = altura en pantalla (fracción) donde terminan de caer,
 * apex = altura en pantalla (px) de la cima del salto: todos llegan arriba, junto al encabezado o tras él.
 * delay / rise / fall = retraso, subida y caída de cada grano (ms ≈ valor × 12, × 2,1 y × 1,9).
 * out = turno en que el grano desaparece: se van apagando uno por uno (primero los pequeños del centro,
 * al final los grandes de los costados) y el último termina de irse antes de llegar a la sección del café.
 * Con "reducir movimiento" se quedan quietos en la portada.
 */
const KERNELS = [
  { x: 7, y: 13, s: 34, r: -24, d: 1.4, blur: 0, soft: 0, layer: "front", end: [0.1, 250], band: 0.3, phase: 0, apex: -30, delay: 0, rise: 380, fall: 620, out: 4 },
  { x: 85, y: 6, s: 26, r: 28, d: 0.8, blur: 0, soft: 0, layer: "back", end: [0.86, 380], band: 0.22, phase: 1.7, apex: -50, delay: 8, rise: 420, fall: 680, out: 2 },
  { x: 85, y: 78, s: 46, r: 22, d: 1.9, blur: 2.6, soft: 0, layer: "front", end: [0.9, 170], band: 0.46, phase: 3.1, apex: 10, delay: 4, rise: 360, fall: 600, out: 5 },
  { x: 3, y: 71, s: 24, r: -38, d: 0.6, blur: 0, soft: 0, layer: "back", end: [0.15, 430], band: 0.52, phase: 4.4, apex: 30, delay: 2, rise: 340, fall: 660, out: 3 },
  { x: 49, y: 95, s: 26, r: 42, d: 0.9, blur: 0, soft: 1.6, layer: "back", end: [0.44, 120], band: 0.4, phase: 5.6, apex: 0, delay: 12, rise: 380, fall: 640, out: 0 },
  { x: 62, y: 2, s: 22, r: -12, d: 0.7, blur: 0, soft: 1.4, layer: "back", end: [0.6, 330], band: 0.3, phase: 2.4, apex: -70, delay: 18, rise: 360, fall: 700, out: 1 },
] as const;

/* Desaparición, en altos de pantalla de scroll: todos se han ido cuando el café (#cafe) asoma al 80 % de la pantalla.
   Los apagados se reparten en OUT_SPAN antes de ese punto y cada uno tarda FADE. */
const OUT_SPAN = 1.3;
const FADE = 0.4;
const LOW = 0.95; // altura de pantalla (fracción) a la que llega cada grano al desaparecer
const RETURN = 160; // px desde arriba: al subir por debajo de aquí, los granos vuelven a la portada
const BEHIND = 900; // px de scroll desde arriba: los "back" pasan por detrás desde aquí
/* Los dos granos del centro (los desenfocados, soft > 0) se turnan según la sección por la que pasan:
   cada uno va por delante en las suyas y por detrás en las demás, así nunca están los dos delante a la vez.
   Orden de <main>: 0 portada, 1 Alma, 2 destacados, 3 menú, 4 café, 5 nosotros, 6 redes, 7 visítanos.
   El cambio cae en el espacio en blanco entre secciones. */
const MID_FRONT: Record<number, number[]> = { 4: [2, 4, 6], 5: [1, 3, 5, 7] };
const YIELD_TO: Record<number, number> = { 5: 4 }; // en un cruce entre secciones, el 5 cede al 4

type Kernel = (typeof KERNELS)[number];
/** Inicio y final en px del contenedor, y el scroll total de la página. */
type Path = { x0: number; y0: number; x1: number; y1: number; scroll: number; vh: number; gone: number };

/* Tiempos de la erupción, en segundos. */
const timing = (k: Kernel) => ({ delay: k.delay * 0.012, rise: k.rise * 0.0021, fall: k.fall * 0.0019 });
const TOTAL = Math.max(...KERNELS.map((k) => {
  const t = timing(k);
  return t.delay + t.rise + t.fall;
}));

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

/* Posición en el contenedor según el momento de la erupción (T, s) y lo bajado (px). */
function place(i: number, path: Path | undefined, T: number, v: number) {
  if (!path) return { x: 0, y: 0 };
  const k = KERNELS[i];
  const tm = timing(k);
  const px = v * path.scroll;
  const top = Math.min(k.apex, path.y0 - 160); // todos suben hasta arriba, también los de abajo
  const band = Math.max(k.band * path.vh, top + 160); // franja donde termina de caer, siempre más abajo que la cima
  /* Desde su franja va bajando por la pantalla al ritmo del scroll y llega abajo justo cuando termina de apagarse. */
  const [, gone] = fadeWindow(k, path);
  /* Ya apagado deja de bajar: si siguiera, se saldría por debajo del pie y alargaría la página. */
  const target = band + (LOW * path.vh - band) * Math.min(px / Math.max(gone, 1), 1);
  const start = path.y0 - px; // su sitio en la portada, visto en pantalla
  const up = clamp01((T - tm.delay) / tm.rise);
  const down = clamp01((T - tm.delay - tm.rise) / tm.fall);
  const sy =
    down > 0
      ? top + (target - top) * easeInOutSine(down) // cae: acelera y se calma al llegar a su franja
      : start + (top - start) * easeOutQuad(up); // sale disparado y frena arriba
  /* Se abre a su carril mientras sube y está arriba: cuando vuelve a aparecer ya viene por su lado. */
  const side = easeInOutSine(clamp01((T - tm.delay - 0.12) / (tm.rise + tm.fall * 0.6)));
  const sway = 14 * k.d * Math.sin((px / path.vh) * Math.PI * 0.9 + k.phase) * clamp01(px / path.vh); // se mece al caer
  return { x: path.x0 + (path.x1 - path.x0) * side + sway, y: sy + px };
}

/** Px de scroll en que el grano empieza a apagarse y en que ya no se ve. */
function fadeWindow(k: Kernel, path: Path) {
  const start = path.gone - (OUT_SPAN - (k.out * (OUT_SPAN - FADE)) / 5) * path.vh;
  return [start, start + FADE * path.vh] as const;
}

/** ¿Va este grano del centro por delante, por la sección en la que está? */
function midFront(i: number, path: Path | undefined, sections: [number, number][], T: number, v: number) {
  const mid = place(i, path, T, v).y + KERNELS[i].s / 2;
  const n = sections.findIndex(([a, b]) => mid >= a && mid < b);
  return MID_FRONT[i]?.includes(n) ?? false;
}

function Grain({
  k,
  i,
  t,
  s,
  p,
  paths,
  sections,
  copy,
}: {
  k: Kernel;
  i: number;
  /** Segundos de la erupción, progreso real del scroll y progreso suavizado (solo para el giro). */
  t: MotionValue<number>;
  s: MotionValue<number>;
  p: MotionValue<number>;
  paths: { current: Path[] };
  /** Límites [arriba, abajo] en px del contenedor de cada sección de <main>. */
  sections: { current: [number, number][] };
  copy: "front" | "back";
}) {
  const dir = k.end[0] < 0.5 ? -1 : 1;
  const tm = timing(k);
  const at = (T: number, v: number) => place(i, paths.current[i], T, v);
  const x = useTransform([t, s], ([T, v]: number[]) => at(T, v).x);
  const y = useTransform([t, s], ([T, v]: number[]) => at(T, v).y);
  const rotate = useTransform([t, p], ([T, v]: number[]) => k.r + dir * (160 * clamp01(T / TOTAL) + 720 * v));
  /* Pasada la mitad de la página se apaga poco a poco (fade). Los "front", siempre delante. Los "back" salen por delante de todo y pasan por detrás de textos y fotos
     en cuanto empiezan a caer (o al pasar BEHIND, si se abrió la página ya bajada). */
  const opacity = useTransform([t, s], ([T, v]: number[]) => {
    const path = paths.current[i];
    let fade = 1;
    if (path) {
      const [a, b] = fadeWindow(k, path);
      fade = 1 - clamp01((v * path.scroll - a) / (b - a));
    }
    if (k.layer === "front") return copy === "front" ? fade : 0;
    let behind = T >= tm.delay + tm.rise + tm.fall * 0.15 || v * (paths.current[i]?.scroll ?? 0) >= BEHIND;
    if (behind && k.soft && midFront(i, paths.current[i], sections.current, T, v)) {
      /* Si el otro del centro ya va por delante, este espera detrás: nunca los dos a la vez. */
      const other = YIELD_TO[i];
      behind = other !== undefined && midFront(other, paths.current[other], sections.current, T, v);
    }
    return (copy === "back") === behind ? fade : 0;
  });
  const drop =
    copy === "front"
      ? "drop-shadow(0 8px 6px rgb(102 66 41 / 0.24)) drop-shadow(0 1px 1px rgb(102 66 41 / 0.2))"
      : "drop-shadow(0 4px 3px rgb(102 66 41 / 0.2))";
  const shadow = k.soft ? `blur(${k.soft}px) ${drop}` : drop;
  if (k.layer === "front" && copy === "back") return null;
  const float = {
    "--float-y": `${3 + 2.5 * k.d}px`,
    "--float-r": `${5 + 3 * k.d}deg`,
    animationDuration: `${3.4 + k.phase * 0.4}s`,
    animationDelay: `-${k.phase}s`,
  } as CSSProperties;
  return (
    <motion.div data-kernel={i} style={{ x, y, opacity }} className="absolute left-0 top-0">
      <div className="kernel-float" style={float}>
        <motion.svg viewBox="0 0 40 45" aria-hidden style={{ rotate, width: k.s, filter: shadow }} className="block overflow-visible">
          <KernelArt blur={k.blur} />
        </motion.svg>
      </div>
    </motion.div>
  );
}

export function FallingKernels() {
  const layerRef = useRef<HTMLDivElement>(null);
  const paths = useRef<Path[]>([]);
  const sections = useRef<[number, number][]>([]);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const s = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));
  const p = useSpring(s, { stiffness: 70, damping: 20, mass: 0.7 });
  const t = useMotionValue(0);
  const launched = useRef(false);
  const flight = useRef<AnimationPlaybackControls | null>(null);

  /* Dispara la erupción al empezar a bajar y la deshace al volver arriba; la animación sigue sola.
     El regreso empieza ya al acercarse a la portada subiendo (RETURN px) y es rápido, para que al llegar
     arriba los granos ya estén en los platos. */
  const launch = (go: boolean) => {
    if (go === launched.current) return;
    launched.current = go;
    flight.current?.stop();
    const now = t.get();
    flight.current = go
      ? animate(t, TOTAL, { duration: TOTAL - now, ease: "linear" })
      : animate(t, 0, { duration: Math.min(now, TOTAL) * 0.28, ease: "linear" });
  };
  useMotionValueEvent(scrollY, "change", (v) => {
    if (reduce) return;
    const goingUp = v < (scrollY.getPrevious() ?? v);
    if (goingUp && v < RETURN) launch(false);
    else if (!goingUp && v > 2) launch(true);
  });

  useEffect(() => {
    const wrap = layerRef.current?.parentElement;
    if (!wrap) return;
    const measure = () => {
      const stage = document.querySelector("[data-kernel-stage]");
      if (!stage) return;
      const w = wrap.getBoundingClientRect();
      const st = stage.getBoundingClientRect();
      const cafeEl = wrap.querySelector("#cafe");
      const cafe = cafeEl ? cafeEl.getBoundingClientRect().top - w.top : w.height;
      paths.current = KERNELS.map((k) => ({
        x0: st.left - w.left + (k.x / 100) * st.width,
        y0: st.top - w.top + (k.y / 100) * st.height,
        x1: k.end[0] * w.width - k.s / 2,
        y1: w.height - k.end[1],
        scroll: Math.max(document.documentElement.scrollHeight - window.innerHeight, 1),
        vh: window.innerHeight,
        gone: cafe - 0.8 * window.innerHeight,
      }));
      // Vuelve a calcular con las medidas nuevas.
      sections.current = [...wrap.querySelectorAll(":scope > main > section")].map((el) => {
        const r = el.getBoundingClientRect();
        return [r.top - w.top, r.bottom - w.top];
      });
      t.set(t.get() + 1e-6);
      setReady(true);
    };
    measure();
    /* Si la página se abre ya bajada (recarga a media página), los granos ya están en su sitio. */
    if (!reduce && window.scrollY > 2 && !launched.current) {
      launched.current = true;
      t.set(TOTAL);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [t, reduce]);

  useEffect(() => () => flight.current?.stop(), []);

  const layer = (which: Kernel["layer"]) => (
    <div
      ref={which === "back" ? layerRef : undefined}
      aria-hidden
      className={cn(
        // overflow-clip: aunque un grano se pase del borde, nunca agranda la página
        "pointer-events-none absolute inset-0 overflow-clip transition-opacity duration-700",
        which === "back" ? "-z-10" : "z-30",
        ready ? "opacity-100" : "opacity-0",
      )}
    >
      {KERNELS.map((k, i) => (
        <Grain key={i} k={k} i={i} t={t} s={s} p={p} paths={paths} sections={sections} copy={which} />
      ))}
    </div>
  );

  return (
    <>
      {layer("back")}
      {layer("front")}
    </>
  );
}
