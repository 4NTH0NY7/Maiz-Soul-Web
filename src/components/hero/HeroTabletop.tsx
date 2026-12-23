"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Transition,
} from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";
import { brand } from "@/data/brand";
import { social } from "@/data/social";
import { CornMark } from "@/components/ui/CornMark";
import { useFinePointer } from "@/lib/media";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

const settle: Transition = { type: "spring", duration: 0.75, bounce: 0.18 };

export type TabletopStarter = { id: string; name: string; price: number };

type PieceProps = {
  className: string;
  rotate: number;
  order: number;
  /** Desplazamiento vertical (px) al salir el hero de pantalla: planos a distinta profundidad. */
  depth: number;
  progress: MotionValue<number>;
  canDrag: boolean;
  bounds: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

/** Una pieza sobre la mesa: se asienta al cargar, se separa en profundidad con el scroll y, con ratón, se mueve. */
function Piece({ className, rotate, order, depth, progress, canDrag, bounds, children }: PieceProps) {
  const y = useTransform(progress, [0, 1], [0, depth]);
  return (
    <motion.div className={cn("absolute", className)} style={{ y }}>
      <motion.div
        className={cn(canDrag && "cursor-grab active:cursor-grabbing")}
        initial={{ opacity: 0, y: -28, rotate: rotate + 5 }}
        animate={{ opacity: 1, y: 0, rotate }}
        transition={{ ...settle, delay: 0.15 + order * 0.09 }}
        drag={canDrag}
        dragConstraints={bounds}
        dragElastic={0.12}
        dragMomentum={false}
        whileDrag={{ scale: 1.03, rotate: rotate + 2, zIndex: 10 }}
        style={{ filter: "drop-shadow(0 18px 22px rgb(20 26 10 / 0.32))" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Portada sin 3D: piezas de la identidad (menú, café y tarjeta) sobre el verde de la marca,
 * en planos a distinta profundidad. Es el respaldo de SplineHero.
 */
export function HeroTabletop({ starters, className }: { starters: TabletopStarter[]; className?: string }) {
  const bounds = useRef<HTMLDivElement>(null);
  const canDrag = useFinePointer();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bounds, offset: ["start 0.6", "end start"] });
  const k = reduce ? 0 : 1;
  const back = useTransform(scrollYProgress, [0, 1], [0, 40 * k]);

  return (
    <div ref={bounds} aria-hidden className={cn("relative aspect-[10/11] w-full select-none sm:aspect-[10/9]", className)}>
      {/* Plano de fondo: el maíz grabado en la mesa, se mueve menos que todo lo demás */}
      <motion.div style={{ y: back }} className="absolute inset-[6%] flex items-center justify-center">
        <CornMark className="h-full w-auto text-maiz-deep/45" strokeWidth={3} />
      </motion.div>

      {/* Menú: Soul Starters */}
      <Piece
        className="left-[0%] top-[4%] w-[62%] sm:left-[2%] sm:top-[8%] sm:w-[54%]"
        rotate={-6}
        order={0}
        depth={70 * k}
        progress={scrollYProgress}
        canDrag={canDrag}
        bounds={bounds}
      >
        <div className="rounded-[10px] bg-crema p-[7%] text-ink">
          <div className="flex items-center justify-between gap-3 rounded-[6px] bg-cafe px-[7%] py-[6%] text-crema">
            <span className="font-display text-[clamp(1.1rem,2.4vw,2rem)] leading-[0.95] uppercase">
              Soul
              <br />
              Starters
            </span>
            <CornMark className="h-[clamp(2.2rem,4.5vw,3.6rem)] w-auto text-arepa" strokeWidth={7} />
          </div>
          <ul className="mt-[7%] flex flex-col gap-[0.45em] text-[clamp(0.8rem,1.15vw,1rem)]">
            {starters.map((s) => (
              <li key={s.id} className="flex items-baseline justify-between gap-3 border-b border-ink/15 pb-[0.45em] last:border-0">
                <span className="font-display uppercase">{s.name}</span>
                <span className="font-medium tabular-nums">{formatPrice(s.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Piece>

      {/* Café visto desde arriba: platillo, taza con asa y el maíz en la espuma */}
      <Piece
        className="right-[2%] top-[0%] w-[38%] sm:right-[4%] sm:top-[2%] sm:w-[36%]"
        rotate={0}
        order={1}
        depth={-110 * k}
        progress={scrollYProgress}
        canDrag={canDrag}
        bounds={bounds}
      >
        <div className="relative aspect-square rounded-full bg-crema-soft p-[9%] shadow-[inset_0_-6px_0_rgb(0_0_0/0.06)]">
          <span className="absolute right-[4%] top-1/2 h-[16%] w-[18%] -translate-y-1/2 rounded-r-full border-[clamp(4px,0.7vw,8px)] border-l-0 border-white" />
          <div className="flex size-full items-center justify-center rounded-full bg-cafe ring-[clamp(5px,0.9vw,10px)] ring-white">
            <div className="flex size-[72%] items-center justify-center rounded-full bg-[#8a5a37]">
              <CornMark className="h-[70%] w-auto text-crema/90" strokeWidth={8} />
            </div>
          </div>
        </div>
      </Piece>

      {/* Tarjeta de presentación */}
      <Piece
        className="bottom-[0%] right-[0%] w-[66%] sm:bottom-[6%] sm:right-[1%] sm:w-[56%]"
        rotate={7}
        order={2}
        depth={160 * k}
        progress={scrollYProgress}
        canDrag={canDrag}
        bounds={bounds}
      >
        <div className="relative aspect-[1.75] overflow-hidden rounded-[10px] bg-arepa p-[7%] text-ink">
          <CornMark className="absolute -right-[10%] -top-[12%] h-[135%] w-auto text-maiz/90" strokeWidth={9} />
          <div className="relative flex h-full max-w-[70%] flex-col justify-end gap-[0.3em] text-[clamp(0.7rem,1.1vw,0.95rem)] leading-tight">
            <span className="font-display text-[clamp(1.1rem,2vw,1.7rem)] leading-none">{brand.contact.phone}</span>
            <span>
              {brand.address.street}
              <br />
              {brand.address.city}, {brand.address.region} {brand.address.postalCode}
            </span>
            <span>{social.instagram.handle}</span>
          </div>
        </div>
      </Piece>
    </div>
  );
}
