"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { Children, useSyncExternalStore, type ReactNode } from "react";
import { useProgress } from "./Scroll";
import { cn } from "@/lib/cn";

/*
 * Lista en cuadrícula que se despliega fila por fila con el scroll: primero aparece la primera fila,
 * luego la segunda baja desde detrás de la primera, la tercera desde detrás de la segunda, y así.
 * Se devuelve al subir. Con "reducir movimiento" queda desplegada.
 *
 * Las columnas tienen que coincidir con las de `className` en cada ancho: `cols` da cuántas hay
 * a partir de cada media query, en orden (la primera que se cumpla gana).
 */

type Cols = { base: number; at?: [query: string, cols: number][] };

function useCols({ base, at = [] }: Cols) {
  return useSyncExternalStore(
    (cb) => {
      const lists = at.map(([q]) => window.matchMedia(q));
      lists.forEach((l) => l.addEventListener("change", cb));
      return () => lists.forEach((l) => l.removeEventListener("change", cb));
    },
    () => at.find(([q]) => window.matchMedia(q).matches)?.[1] ?? base,
    () => base,
  );
}

type ListProps = { cols: Cols; className?: string; itemClassName?: string };

export function Cascade({ children, cols, ...rest }: ListProps & { children: ReactNode }) {
  const n = useCols(cols);
  const items = Children.toArray(children);
  // La clave por columnas vuelve a montar la lista si cambia el ancho: cada fila recalcula su índice.
  return <CascadeList key={n} items={items} n={n} {...rest} />;
}

function CascadeList({ items, n, className, itemClassName }: Omit<ListProps, "cols"> & { items: ReactNode[]; n: number }) {
  const rows = Math.ceil(items.length / n);
  const { ref, p } = useProgress<HTMLOListElement>(["start 88%", rows > 4 ? "start 20%" : "start 45%"]);
  // t va de 0 a `rows`: el primer tramo enciende la primera fila, cada tramo siguiente suelta una fila más.
  const t = useTransform(p, [0, 1], [0, rows]);
  return (
    <ol ref={ref} className={className}>
      {items.map((item, i) => (
        <Row key={i} t={t} row={Math.floor(i / n)} rows={rows} className={itemClassName}>
          {item}
        </Row>
      ))}
    </ol>
  );
}

type RowProps = { t: MotionValue<number>; row: number; rows: number; className?: string; children: ReactNode };

function Row({ t, row, rows, className, children }: RowProps) {
  // Filas ya soltadas (continuo): esta fila baja una altura propia por cada fila que se suelta hasta la suya.
  const y = useTransform(t, (v) => {
    const released = Math.min(Math.max(v - 1, 0), rows - 1);
    return `${-Math.max(0, row - released) * 100}%`;
  });
  const opacity = useTransform(t, (v) => (row === 0 ? Math.min(Math.max(v, 0), 1) : Math.min(Math.max(v - row, 0), 1)));
  return (
    <motion.li style={{ y, opacity, zIndex: rows - row }} className={cn("relative bg-paper", className)}>
      {children}
    </motion.li>
  );
}
