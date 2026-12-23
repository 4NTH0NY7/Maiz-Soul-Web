"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribeQuery(query: string) {
  return (onChange: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  };
}

/** Media query sin setState en efectos. En el servidor devuelve `serverValue`. */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const subscribe = useCallback((cb: () => void) => subscribeQuery(query)(cb), [query]);
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** Puntero fino con hover real (ratón o trackpad). */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
};

function deviceIsCapable(): boolean {
  const nav = navigator as NavigatorHints;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$|^3g$/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency < 4) return false;
  // WebGL disponible
  try {
    const canvas = document.createElement("canvas");
    if (!(canvas.getContext("webgl2") || canvas.getContext("webgl"))) return false;
  } catch {
    return false;
  }
  return true;
}

let capableCache: boolean | null = null;

const subscribeReducedMotion = (onChange: () => void) =>
  subscribeQuery("(prefers-reduced-motion: reduce)")(() => {
    capableCache = null;
    onChange();
  });

/** ¿Vale la pena montar una escena 3D en este dispositivo? */
export function useCanUse3D(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => (capableCache ??= deviceIsCapable()),
    () => false,
  );
}
