"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT, delay },
  }),
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Aparece una sola vez al entrar en pantalla.
 * `amount` bajo + margen negativo pequeño: los bloques altos también se disparan,
 * así nada queda oculto. Sin JS, <noscript> en el layout fuerza la visibilidad.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      className={className}
      variants={item}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -8% 0px" }}
      custom={delay}
    >
      {children}
    </Tag>
  );
}

const group: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

/** Contenedor que escalona a sus hijos <RevealItem>. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={group}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -8% 0px" }}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag data-reveal className={className} variants={item}>
      {children}
    </Tag>
  );
}
