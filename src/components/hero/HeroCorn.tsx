"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CORN_VIEWBOX, cornKernels, cornStrokes } from "@/components/ui/corn-geometry";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Ilustración de portada mientras no haya escena 3D: un arco de luz como los paneles
 * del salón, con el maíz de la marca en línea fina dentro.
 * Tres planos: el marco (fijo), el panel de luz y el maíz, que sube más lento con el scroll.
 * Al cargar, el panel se abre de abajo arriba (clip-path); con reducir movimiento ya está abierto.
 */
export function HeroCorn() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const corn = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const panel = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 24]);

  return (
    <div ref={ref} aria-hidden className="relative aspect-[3/4] w-full">
      {/* Marco exterior: una línea fina separada del panel */}
      <div className="absolute inset-0 rounded-t-full border border-ink/12" />

      <motion.div
        data-reveal
        style={{ y: panel }}
        initial={reduce ? false : { clipPath: "inset(100% 0 0 0 round 999px 999px 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 0 0)" }}
        transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.15 }}
        className="absolute inset-3 overflow-hidden rounded-t-full bg-crema-soft sm:inset-4"
      >
        {/* Luz cálida desde arriba, como un panel retroiluminado */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,#fffaf2_0%,transparent_70%)]" />
        <motion.svg
          viewBox={CORN_VIEWBOX}
          style={{ y: corn }}
          className="absolute inset-x-0 bottom-[9%] mx-auto h-[66%] w-auto text-maiz"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {cornStrokes.map((d) => (
            <path key={d} d={d} />
          ))}
          {cornKernels.map((k) => (
            <ellipse key={`${k.cx}-${k.cy}`} {...k} fill="var(--color-arepa)" fillOpacity={0.45} />
          ))}
        </motion.svg>
      </motion.div>
    </div>
  );
}
