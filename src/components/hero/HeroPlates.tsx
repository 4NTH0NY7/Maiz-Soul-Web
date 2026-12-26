"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { dishPhotos } from "@/data/menu";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* Granos de maíz sueltos alrededor de los platos (el equivalente a los granos de café de la referencia).
   x/y en % del escenario, s = tamaño en px, d = profundidad para el parallax, blur = fuera de foco. */
const KERNELS = [
  { x: 8, y: 14, s: 22, r: -20, d: 1.4, blur: 0 },
  { x: 86, y: 8, s: 16, r: 25, d: 0.8, blur: 0 },
  { x: 92, y: 58, s: 30, r: 10, d: 1.9, blur: 2.5 },
  { x: 4, y: 72, s: 14, r: -35, d: 0.6, blur: 0 },
  { x: 58, y: 96, s: 18, r: 40, d: 1.2, blur: 0 },
] as const;

function Kernel({ k, progress }: { k: (typeof KERNELS)[number]; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [0, -120 * k.d]);
  return (
    <motion.svg
      viewBox="0 0 20 24"
      aria-hidden
      style={{ left: `${k.x}%`, top: `${k.y}%`, width: k.s, y, rotate: k.r, filter: k.blur ? `blur(${k.blur}px)` : undefined }}
      className="absolute"
    >
      <ellipse cx="10" cy="12" rx="8.4" ry="10.4" fill="var(--color-arepa)" stroke="var(--color-cafe)" strokeOpacity="0.35" />
      <ellipse cx="7.5" cy="8.5" rx="2.4" ry="3.2" fill="#fff" opacity="0.45" />
    </motion.svg>
  );
}

type HeroPlatesProps = {
  alt: string;
  badge: { name: string; price: string };
};

/**
 * Composición de portada con fotos reales: Corn Ribs al frente, empanadas detrás,
 * un sello de precio y granos de maíz sueltos. Cada pieza se asienta al cargar y
 * se separa un poco con el scroll (planos a distinta profundidad).
 */
export function HeroPlates({ alt, badge }: HeroPlatesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const depth = (n: number) => (reduce ? 0 : n);
  const yMain = useTransform(scrollYProgress, [0, 1], [0, depth(-40)]);
  const yBack = useTransform(scrollYProgress, [0, 1], [0, depth(30)]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, depth(-90)]);
  const kernels = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));

  const settle = (delay: number, from: { y?: number; rotate?: number; scale?: number }) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, ...from },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.9, ease: EASE_OUT, delay },
        };

  const main = dishPhotos["corn-ribs"];
  const back = dishPhotos.empanadas;

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[34rem]">
      {/* Disco de luz y aro fino detrás de los platos */}
      <div aria-hidden className="absolute inset-[6%] rounded-full bg-crema-soft" />
      <div aria-hidden className="absolute inset-[1%] rounded-full border border-ink/10" />

      {/* Plato de atrás */}
      <motion.div style={{ y: yBack }} className="absolute right-[2%] top-[8%] w-[46%]">
        <motion.div data-reveal {...settle(0.15, { y: -24 })} style={{ rotate: 10 }}>
          <Image
            src={back.src}
            alt=""
            width={back.width}
            height={back.height}
            sizes="(min-width: 768px) 15rem, 40vw"
            className="h-auto w-full drop-shadow-[0_18px_22px_rgb(43_28_18/0.22)]"
          />
        </motion.div>
      </motion.div>

      {/* Plato principal */}
      <motion.div style={{ y: yMain }} className="absolute bottom-[12%] left-[2%] w-[80%]">
        <motion.div data-reveal {...settle(0, { y: 30, scale: 0.97 })} style={{ rotate: -6 }}>
          <Image
            src={main.src}
            alt={alt}
            width={main.width}
            height={main.height}
            priority
            sizes="(min-width: 768px) 27rem, 80vw"
            className="h-auto w-full drop-shadow-[0_34px_32px_rgb(43_28_18/0.28)]"
          />
        </motion.div>
      </motion.div>

      {/* Sello de precio */}
      <motion.div style={{ y: yBadge }} className="absolute bottom-[6%] right-[8%]">
        <motion.div
          data-reveal
          {...settle(0.35, { y: 16, scale: 0.9 })}
          style={{ rotate: -8 }}
          className="flex size-[6.75rem] flex-col items-center justify-center rounded-full bg-arepa text-center text-ink shadow-[0_14px_28px_-10px_rgb(43_28_18/0.45)] ring-[3px] ring-inset ring-paper/70 sm:size-[7.75rem]"
        >
          <span className="text-[0.8125rem] leading-none tracking-[0.02em]">{badge.name}</span>
          <span className="mt-1 font-display text-[2rem] leading-none sm:text-[2.375rem]">{badge.price}</span>
        </motion.div>
      </motion.div>

      {KERNELS.map((k) => (
        <Kernel key={`${k.x}-${k.y}`} k={k} progress={kernels} />
      ))}
    </div>
  );
}
