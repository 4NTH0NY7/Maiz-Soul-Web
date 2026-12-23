"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Respeta "reducir movimiento": quita desplazamientos y conserva los fundidos. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
