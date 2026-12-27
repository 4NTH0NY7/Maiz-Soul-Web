"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useId, useRef } from "react";
import { dishPhotos, heroCoffee } from "@/data/menu";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/* Granos de maíz sueltos alrededor del café: la forma del grano del dibujo de la marca, en amarillo
   maíz con su germen pálido, con volumen: luz arriba a la izquierda, borde en sombra,
   germen hundido y una sombra suave debajo.
   x/y en % del escenario, s = ancho en px, d = profundidad para el parallax, blur = barrido de movimiento a lo largo del grano (0 = nítido). */
const KERNELS = [
  { x: 7, y: 13, s: 34, r: -24, d: 1.4, blur: 0 },
  { x: 85, y: 6, s: 26, r: 28, d: 0.8, blur: 0 },
  { x: 85, y: 78, s: 46, r: 22, d: 1.9, blur: 2.6 },
  { x: 3, y: 71, s: 24, r: -38, d: 0.6, blur: 0 },
  { x: 49, y: 95, s: 29, r: 42, d: 1.2, blur: 0 },
] as const;

const KERNEL_BODY =
  "M20 43C16 42.6 5.6 30 3 17.2 1.5 9.6 6 3.4 13 3c4-.3 10-.3 14 0 7 .4 11.5 6.6 10 14.2C34.4 30 24 42.6 20 43Z";
const KERNEL_GERM = "M20 39.6c-4.4 0-7-4-6-9.6 1-5.4 3.8-9.4 6-9.4s5 4 6 9.4c1 5.6-1.6 9.6-6 9.6Z";

function Kernel({ k, progress }: { k: (typeof KERNELS)[number]; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [0, -120 * k.d]);
  const id = useId().replace(/:/g, "");
  const shadow = "drop-shadow(0 5px 4px rgb(102 66 41 / 0.26)) drop-shadow(0 1px 1px rgb(102 66 41 / 0.22))";
  return (
    <motion.svg
      viewBox="0 0 40 45"
      aria-hidden
      style={{
        left: `${k.x}%`,
        top: `${k.y}%`,
        width: k.s,
        y,
        rotate: k.r,
        filter: shadow,
      }}
      className="absolute overflow-visible"
    >
      <defs>
        {/* Barrido de movimiento: más borroso a lo largo del grano que a lo ancho, como si cayera */}
        {k.blur ? (
          <filter id={`${id}m`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation={`${k.blur * 0.35} ${k.blur}`} />
          </filter>
        ) : null}
        {/* Cuerpo: amarillo maíz, luz arriba a la izquierda, borde más tostado */}
        <radialGradient id={`${id}b`} cx="0.36" cy="0.26" r="0.82">
          <stop offset="0" stopColor="#fde7b4" />
          <stop offset="0.4" stopColor="#f4c574" />
          <stop offset="0.8" stopColor="#e2a24a" />
          <stop offset="1" stopColor="#c7832f" />
        </radialGradient>
        {/* Germen: el ojo pálido del grano, con sombra arriba como si estuviera hundido */}
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7c690" />
          <stop offset="0.55" stopColor="#fbf0da" />
          <stop offset="1" stopColor="#fffaf0" />
        </linearGradient>
        <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9c98f" />
          <stop offset="1" stopColor="#f7e3bb" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g filter={k.blur ? `url(#${id}m)` : undefined}>
      <path d={KERNEL_BODY} fill={`url(#${id}b)`} />
      {/* Germen: aro crema y centro café hundido */}
      <path d={KERNEL_GERM} fill={`url(#${id}g)`} />
      <path d={KERNEL_GERM} fill={`url(#${id}i)`} transform="translate(20 30.6) scale(0.6) translate(-20 -30.3)" />
      {/* Brillo de la cara de arriba */}
      <ellipse cx="13" cy="10" rx="7.5" ry="4.4" transform="rotate(-18 13 10)" fill={`url(#${id}h)`} />
      <ellipse cx="11" cy="8.6" rx="2.4" ry="1.3" transform="rotate(-18 11 8.6)" fill="#fff" opacity="0.5" />
      </g>
    </motion.svg>
  );
}

type HeroPlatesProps = {
  alt: string;
  badge: { name: string; price: string };
};

/**
 * Composición de portada con fotos reales: el Pistachio Signature al frente, Corn Ribs detrás,
 * un sello de precio y granos de maíz sueltos. Cada pieza se asienta al cargar y
 * se separa un poco con el scroll (planos a distinta profundidad).
 */
export function HeroPlates({ alt, badge }: HeroPlatesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const depth = (n: number) => (reduce ? 0 : n);
  const yMain = useTransform(scrollYProgress, [0, 1], [0, depth(-40)]);
  const yBack = useTransform(scrollYProgress, [0, 1], [0, depth(30)]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, depth(-50)]);
  const kernels = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));

  const settle = (delay: number, from: { y?: number; rotate?: number; scale?: number }) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, ...from },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.9, ease: EASE_OUT, delay },
        };

  const main = heroCoffee.photo;
  const back = dishPhotos["corn-ribs"];

  /* Corn Ribs detrás a la derecha, el café al frente a la izquierda */
  const plates = [
    {
      key: "atras",
      photo: back,
      alt: "",
      priority: false,
      y: yBack,
      box: "absolute right-[-2%] top-[10%] w-[58%]",
      rotate: 8,
      delay: 0.15,
      from: { y: -24 },
      sizes: "(min-width: 768px) 25rem, 58vw",
      shadow: { y: 18, blur: 11, opacity: 0.2 },
    },
    {
      key: "frente",
      photo: main,
      alt,
      priority: true,
      y: yMain,
      box: "absolute bottom-[8%] left-[2%] w-[70%]",
      rotate: -3,
      delay: 0,
      from: { y: 30, scale: 0.97 },
      sizes: "(min-width: 768px) 30rem, 70vw",
      shadow: { y: 34, blur: 16, opacity: 0.26 },
    },
  ];

  return (
    <figure className="mx-auto w-full max-w-[42rem] md:max-w-[min(42rem,calc(100svh-11rem))]">
      <div ref={ref} className="relative aspect-square w-full">
        {/* Disco de luz y aro fino detrás de los platos */}
        <div aria-hidden className="absolute inset-[6%] rounded-full bg-crema-soft" />
        <div aria-hidden className="absolute inset-[1%] rounded-full border border-ink/10" />

        {/* Capas, de atrás hacia adelante: sombras de los platos, plato de atrás, sello de precio, vaso.
            Así el sello queda sobre el plato y bajo el vaso, y ninguna sombra le cae encima. */}
        {plates.map((p) => (
          <motion.div key={`${p.key}-sombra`} aria-hidden style={{ y: p.y }} className={p.box}>
            <motion.div {...settle(p.delay, p.from)} style={{ rotate: p.rotate }}>
              <div style={{ transform: `translateY(${p.shadow.y}px)`, opacity: p.shadow.opacity }}>
                <Image
                  src={p.photo.src}
                  alt=""
                  width={p.photo.width}
                  height={p.photo.height}
                  sizes={p.sizes}
                  className="h-auto w-full"
                  style={{ filter: `brightness(0) blur(${p.shadow.blur}px)` }}
                />
              </div>
            </motion.div>
          </motion.div>
        ))}

        {/* Plato de atrás */}
        {[plates[0]].map((p) => (
          <motion.div key={p.key} style={{ y: p.y }} className={p.box}>
            <motion.div data-reveal {...settle(p.delay, p.from)} style={{ rotate: p.rotate }}>
              <Image
                src={p.photo.src}
                alt={p.alt}
                width={p.photo.width}
                height={p.photo.height}
                priority={p.priority}
                sizes={p.sizes}
                className="h-auto w-full"
              />
            </motion.div>
          </motion.div>
        ))}

        {/* Sello de precio: por encima del plato de atrás y por debajo del vaso */}
        <motion.div style={{ y: yBadge }} className="absolute left-[66%] top-[41%] sm:left-[70%] sm:top-[43%]">
          <motion.div
            data-reveal
            {...settle(0.35, { y: 16, scale: 0.9 })}
            style={{ rotate: -8 }}
            className="flex size-[7rem] flex-col items-center justify-center rounded-full bg-arepa text-center text-ink shadow-[0_14px_28px_-10px_rgb(43_28_18/0.45)] ring-[3px] ring-inset ring-paper/70 sm:size-[9rem]"
          >
            <span className="max-w-[5.5rem] text-[0.8125rem] leading-[1.15] tracking-[0.02em] sm:max-w-[7rem] sm:text-[0.9375rem]">{badge.name}</span>
            <span className="mt-1 font-display text-[2.125rem] leading-none sm:text-[2.75rem]">{badge.price}</span>
          </motion.div>
        </motion.div>

        {/* Vaso al frente */}
        {[plates[1]].map((p) => (
          <motion.div key={p.key} style={{ y: p.y }} className={p.box}>
            <motion.div data-reveal {...settle(p.delay, p.from)} style={{ rotate: p.rotate }}>
              <Image
                src={p.photo.src}
                alt={p.alt}
                width={p.photo.width}
                height={p.photo.height}
                priority={p.priority}
                sizes={p.sizes}
                className="h-auto w-full"
              />
            </motion.div>
          </motion.div>
        ))}

        {KERNELS.map((k) => (
          <Kernel key={`${k.x}-${k.y}`} k={k} progress={kernels} />
        ))}
      </div>
    </figure>
  );
}
