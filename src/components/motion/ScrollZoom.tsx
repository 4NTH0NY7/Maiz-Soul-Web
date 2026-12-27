"use client";

import { motion, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useProgress } from "./Scroll";

/**
 * Foto que se mueve dentro de su marco con el scroll: entra un poco más cerca y más abajo,
 * y se asienta al cruzar la pantalla, como mirar por una ventana mientras se camina.
 * El marco debe recortar (overflow-hidden). Con "reducir movimiento" la foto queda quieta.
 */
export function ScrollZoom({ children }: { children: ReactNode }) {
  const { ref, p: scrollYProgress } = useProgress(["start end", "end start"], { rest: 0.55 });
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [1.16, 1.03, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  return (
    <div ref={ref}>
      <motion.div style={{ scale, y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
