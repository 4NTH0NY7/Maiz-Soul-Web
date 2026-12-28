"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Movimiento ligado al scroll: avanza con la rueda y se devuelve al subir.
 * Todo usa transform y opacity. Con "reducir movimiento" el progreso se queda en 1: todo quieto en su sitio final.
 * El servidor no conoce esa preferencia, así que el marcado es el mismo y el cambio llega después de hidratar.
 */

export type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];
const SMOOTH = { stiffness: 140, damping: 30, mass: 0.35 };

/**
 * Progreso 0 → 1 del elemento cruzando la ventana, suavizado con un resorte.
 * Con "reducir movimiento" se queda fijo en `rest` (por defecto 1, el estado final).
 */
export function useProgress<T extends HTMLElement = HTMLDivElement>(
  offset: Offset,
  { spring = SMOOTH, rest = 1 }: { spring?: Parameters<typeof useSpring>[1]; rest?: number } = {},
) {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const smooth = useSpring(scrollYProgress, spring);
  const p = useMotionValue(0);
  useMotionValueEvent(smooth, "change", (v) => {
    if (!reduce) p.set(v);
  });
  useEffect(() => {
    p.jump(reduce ? rest : smooth.get());
  }, [reduce, rest, p, smooth]);
  return { ref, p };
}

type SlideProps = {
  children: ReactNode;
  /** De dónde llega: izquierda, derecha o desde abajo. */
  from?: "left" | "right" | "up";
  /** Recorrido en px. */
  distance?: number;
  /** Giro con el que llega, en grados. */
  rotate?: number;
  className?: string;
};

/** Llega desde un lado mientras entra en pantalla y queda en su sitio a 60% de la ventana. */
export function Slide({ children, from = "left", distance = 120, rotate = 0, className }: SlideProps) {
  const { ref, p } = useProgress(["start 98%", "start 60%"]);
  const sign = from === "left" ? -1 : 1;
  const x = useTransform(p, [0, 1], [from === "up" ? 0 : sign * distance, 0]);
  const y = useTransform(p, [0, 1], [from === "up" ? distance : 0, 0]);
  const r = useTransform(p, [0, 1], [rotate, 0]);
  const opacity = useTransform(p, [0, 0.7], [0, 1]);
  return (
    <motion.div ref={ref} style={{ x, y, rotate: r, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

function Word({ word, i, n, p }: { word: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

/** Frase que se va pintando palabra por palabra mientras cruza la pantalla. */
export function Words({ text, className }: { text: string; className?: string }) {
  const { ref, p } = useProgress(["start 85%", "center 45%"]);
  const words = text.split(" ");
  return (
    <div ref={ref}>
      <p className={className}>
        {words.map((w, i) => (
          <Word key={i} word={w} i={i} n={words.length} p={p} />
        ))}
      </p>
    </div>
  );
}

/** Gira hasta quedar derecho mientras entra en pantalla (para la foto de un plato). */
export function Spin({ children, from = -24, className }: { children: ReactNode; from?: number; className?: string }) {
  const { ref, p } = useProgress(["start end", "start 45%"]);
  const rotate = useTransform(p, [0, 1], [from, 0]);
  const scale = useTransform(p, [0, 1], [0.86, 1]);
  return (
    <motion.div ref={ref} style={{ rotate, scale }} className={className}>
      {children}
    </motion.div>
  );
}

/** Sube desde abajo, recortado por su contenedor, al llegar al final de la página. */
export function Rise({ children, className }: { children: ReactNode; className?: string }) {
  const { ref, p } = useProgress(["start end", "end end"]);
  const y = useTransform(p, [0, 1], ["70%", "0%"]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Aparece de abajo hacia arriba, saliendo de detrás de su propio borde (recorte), mientras entra en pantalla.
 * Para titulares cortos: el texto sube desde una línea invisible y se asienta.
 */
export function Unveil({ children, className }: { children: ReactNode; className?: string }) {
  const { ref, p } = useProgress(["start 96%", "start 62%"]);
  const y = useTransform(p, [0, 1], ["105%", "0%"]);
  const opacity = useTransform(p, [0, 0.5], [0, 1]);
  return (
    <div ref={ref} className={cn("overflow-hidden pb-[0.12em]", className)}>
      <motion.div style={{ y, opacity }}>{children}</motion.div>
    </div>
  );
}
