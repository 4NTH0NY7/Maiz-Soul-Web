"use client";

import { motion, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useProgress } from "./Scroll";
import { cn } from "@/lib/cn";

/**
 * Panel de luz que se enciende con el scroll: entra girado en 3D, apagado, y al llegar
 * a la mitad de la pantalla queda de frente con su luz cálida encendida, como en el local.
 * `index` 0, 1, 2: el de la izquierda gira desde la izquierda, el del centro de frente, el de la derecha desde la derecha.
 * Con "reducir movimiento" el panel aparece ya encendido y sin giro.
 */
export function LightUp({ children, index, className }: { children: ReactNode; index: number; className?: string }) {
  const { ref, p } = useProgress<HTMLSpanElement>(["start end", "center 60%"], {
    spring: { stiffness: 160, damping: 32, mass: 0.4 },
  });
  const side = index - 1;

  const rotateX = useTransform(p, [0, 1], [22, 0]);
  const rotateY = useTransform(p, [0, 1], [side * -16, 0]);
  const y = useTransform(p, [0, 1], [32, 0]);
  const glow = useTransform(p, [0.45, 1], [0, 1]);
  const dim = useTransform(p, [0.3, 0.95], [0.55, 0]);

  return (
    <span ref={ref} className={cn("relative block [perspective:900px]", className)}>
      <motion.span style={{ rotateX, rotateY, y }} className="relative block will-change-transform">
        {/* Resplandor de la luz encendida */}
        <motion.span
          aria-hidden
          style={{ opacity: glow }}
          className="absolute inset-0 rounded-[5px] shadow-[0_10px_26px_-8px_rgb(241_190_113/0.85)] sm:shadow-[0_22px_56px_-12px_rgb(241_190_113/0.75)]"
        />
        {children}
        {/* Panel apagado: una capa tostada que se retira cuando la luz se enciende */}
        <motion.span
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 rounded-[5px] bg-[#c9ae86] mix-blend-multiply"
        />
      </motion.span>
    </span>
  );
}
