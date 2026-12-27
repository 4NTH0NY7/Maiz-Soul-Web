"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { dishPhotos, heroCoffee } from "@/data/menu";
import { KernelArt } from "@/components/ui/KernelArt";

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

type Pointer = { x: MotionValue<number>; y: MotionValue<number> };

/** Capa que se corre con el mouse: más `depth`, más cerca de la cámara y más se mueve. */
function Drift({ depth, pointer, children }: { depth: number; pointer: Pointer; children: ReactNode }) {
  const x = useTransform(pointer.x, (v) => v * depth);
  const y = useTransform(pointer.y, (v) => v * depth);
  return <motion.div style={{ x, y }}>{children}</motion.div>;
}

function Kernel({ k, progress, pointer }: { k: (typeof KERNELS)[number]; progress: MotionValue<number>; pointer: Pointer }) {
  /* Al bajar, cada grano sube según su profundidad y se abre hacia su lado: se dispersan. */
  const out = (k.x - 50) / 50;
  const y = useTransform([progress, pointer.y], ([p, q]: number[]) => -200 * k.d * p + q * 16 * k.d);
  const x = useTransform([progress, pointer.x], ([p, q]: number[]) => out * 140 * p + q * 16 * k.d);
  const spin = useTransform(progress, [0, 1], [k.r, k.r + 220 * Math.sign(out || 1)]);
  const shadow = "drop-shadow(0 5px 4px rgb(102 66 41 / 0.26)) drop-shadow(0 1px 1px rgb(102 66 41 / 0.22))";
  return (
    <motion.svg
      viewBox="0 0 40 45"
      aria-hidden
      style={{
        left: `${k.x}%`,
        top: `${k.y}%`,
        width: k.s,
        x,
        y,
        rotate: spin,
        filter: shadow,
      }}
      className="absolute overflow-visible"
    >
      <KernelArt blur={k.blur} />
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
 * se separa un poco con el scroll (planos a distinta profundidad). Con el mouse, cada plano se corre
 * según su profundidad y el conjunto se inclina en 3D.
 */
export function HeroPlates({ alt, badge }: HeroPlatesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const depth = (n: number) => (reduce ? 0 : n);
  /* Al bajar: el vaso baja y gira un poco, el plato se va arriba a la derecha girando, el sello sube girando. */
  const yMain = useTransform(scrollYProgress, [0, 1], [0, depth(90)]);
  const rMain = useTransform(scrollYProgress, [0, 1], [0, depth(-9)]);
  const yBack = useTransform(scrollYProgress, [0, 1], [0, depth(-70)]);
  const xBack = useTransform(scrollYProgress, [0, 1], [0, depth(90)]);
  const rBack = useTransform(scrollYProgress, [0, 1], [0, depth(38)]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, depth(-40)]);
  const rBadge = useTransform(scrollYProgress, [0, 1], [0, depth(30)]);
  const kernels = useTransform(scrollYProgress, (v) => (reduce ? 0 : v));

  /* Mouse: -0.5 a 0.5 respecto al centro del escenario, suavizado con un resorte.
     Solo con mouse o trackpad; en táctil y con "reducir movimiento" se queda quieto. */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spring = { stiffness: 70, damping: 18, mass: 0.7 };
  const pointer = { x: useSpring(rawX, spring), y: useSpring(rawY, spring) };
  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const cx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width));
      const cy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
      rawX.set(cx * 0.5);
      rawY.set(cy * 0.5);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, rawX, rawY]);

  /* Toda la composición se inclina un poco en 3D: hacia el mouse, y hacia atrás al bajar. */
  const rotateY = useTransform(pointer.x, (v) => v * 7);
  const rotateX = useTransform([pointer.y, scrollYProgress], ([a, b]: number[]) => -a * 6 + (reduce ? 0 : b * 10));

  /* La entrada corre siempre: con "reducir movimiento", MotionConfig quita el desplazamiento y deja
     solo el fundido. Saltarla según useReducedMotion dejaba las fotos invisibles, porque en el primer
     render ese valor aún no se conoce y el estado inicial (opacidad 0) ya quedaba aplicado. */
  const settle = (delay: number, from: { y?: number; rotate?: number; scale?: number }) => ({
    initial: { opacity: 0, ...from },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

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
      x: xBack,
      spin: rBack,
      box: "absolute right-[-2%] top-[10%] w-[58%]",
      rotate: 8,
      delay: 0.15,
      from: { y: -24 },
      sizes: "(min-width: 768px) 25rem, 58vw",
      shadow: { y: 18, blur: 11, opacity: 0.2 },
      depth: 12,
    },
    {
      key: "frente",
      photo: main,
      alt,
      priority: true,
      y: yMain,
      x: undefined,
      spin: rMain,
      box: "absolute bottom-[8%] left-[2%] w-[70%]",
      rotate: -3,
      delay: 0,
      from: { y: 30, scale: 0.97 },
      sizes: "(min-width: 768px) 30rem, 70vw",
      shadow: { y: 34, blur: 16, opacity: 0.26 },
      depth: 26,
    },
  ];

  return (
    <figure className="mx-auto w-full max-w-[42rem] md:max-w-[min(42rem,calc(100svh-11rem))]">
      <div ref={ref} className="relative aspect-square w-full [perspective:1400px]">
      <motion.div style={{ rotateX, rotateY }} className="absolute inset-0">
        {/* Disco de luz y aro fino detrás de los platos */}
        <div aria-hidden className="absolute inset-[6%] rounded-full bg-crema-soft" />
        <div aria-hidden className="absolute inset-[1%] rounded-full border border-ink/10" />

        {/* Capas, de atrás hacia adelante: sombras de los platos, plato de atrás, sello de precio, vaso.
            Así el sello queda sobre el plato y bajo el vaso, y ninguna sombra le cae encima. */}
        {plates.map((p) => (
          <motion.div key={`${p.key}-sombra`} aria-hidden style={{ y: p.y, x: p.x, rotate: p.spin }} className={p.box}>
            <Drift depth={p.depth * 0.6} pointer={pointer}>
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
            </Drift>
          </motion.div>
        ))}

        {/* Plato de atrás */}
        {[plates[0]].map((p) => (
          <motion.div key={p.key} style={{ y: p.y, x: p.x, rotate: p.spin }} className={p.box}>
            <Drift depth={p.depth} pointer={pointer}>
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
            </Drift>
          </motion.div>
        ))}

        {/* Sello de precio: por encima del plato de atrás y por debajo del vaso */}
        <motion.div style={{ y: yBadge, rotate: rBadge }} className="absolute left-[66%] top-[41%] sm:left-[70%] sm:top-[43%]">
          <Drift depth={18} pointer={pointer}>
          <motion.div
            data-reveal
            {...settle(0.35, { y: 16, scale: 0.9 })}
            style={{ rotate: -8 }}
            className="flex size-[7rem] flex-col items-center justify-center rounded-full bg-arepa text-center text-ink shadow-[0_14px_28px_-10px_rgb(43_28_18/0.45)] ring-[3px] ring-inset ring-paper/70 sm:size-[9rem]"
          >
            <span className="max-w-[5.5rem] text-[0.8125rem] leading-[1.15] tracking-[0.02em] sm:max-w-[7rem] sm:text-[0.9375rem]">{badge.name}</span>
            <span className="mt-1 font-display text-[2.125rem] leading-none sm:text-[2.75rem]">{badge.price}</span>
          </motion.div>
          </Drift>
        </motion.div>

        {/* Vaso al frente */}
        {[plates[1]].map((p) => (
          <motion.div key={p.key} style={{ y: p.y, x: p.x, rotate: p.spin }} className={p.box}>
            <Drift depth={p.depth} pointer={pointer}>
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
            </Drift>
          </motion.div>
        ))}

        {KERNELS.map((k) => (
          <Kernel key={`${k.x}-${k.y}`} k={k} progress={kernels} pointer={pointer} />
        ))}
      </motion.div>
      </div>
    </figure>
  );
}
