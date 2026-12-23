"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { TiltOptions } from "vanilla-tilt";
import { cn } from "@/lib/cn";

type TiltElement = HTMLDivElement & { vanillaTilt?: { destroy: () => void } };

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  options?: TiltOptions;
};

const DEFAULTS: TiltOptions = {
  max: 6,
  speed: 500,
  scale: 1.02,
  perspective: 1100,
  glare: true,
  "max-glare": 0.14,
  gyroscope: false,
  reset: true,
  easing: "cubic-bezier(0.23, 1, 0.32, 1)",
};

/**
 * Inclinación 3D sutil con vanilla-tilt.
 * Solo se activa con ratón/trackpad (en táctil el tilt se pelea con el scroll)
 * y si el usuario no pidió reducir movimiento. La librería se carga bajo demanda.
 */
export function TiltCard({ children, className, options }: TiltCardProps) {
  const ref = useRef<TiltElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const teardown = () => el.vanillaTilt?.destroy();

    const setup = async () => {
      teardown();
      if (!fine.matches || reduce.matches) return;
      const { default: VanillaTilt } = await import("vanilla-tilt");
      if (cancelled) return;
      VanillaTilt.init(el, { ...DEFAULTS, ...options });
    };

    setup();
    fine.addEventListener("change", setup);
    reduce.addEventListener("change", setup);
    return () => {
      cancelled = true;
      fine.removeEventListener("change", setup);
      reduce.removeEventListener("change", setup);
      teardown();
    };
  }, [options]);

  return (
    <div ref={ref} className={cn("[transform-style:preserve-3d]", className)}>
      {children}
    </div>
  );
}
