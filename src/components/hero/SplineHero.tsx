"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { useCanUse3D } from "@/lib/media";
import { cn } from "@/lib/cn";
import { HeroTabletop, type TabletopStarter } from "./HeroTabletop";

/* El runtime de Spline lee `window` al importarse: se carga solo en el navegador y en su propio bundle. */
const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type SplineHeroProps = {
  sceneUrl?: string;
  /** Si la escena no termina de cargar en este tiempo, se queda la ilustración. */
  timeoutMs?: number;
  starters: TabletopStarter[];
  className?: string;
};

/**
 * Elemento 3D de portada.
 * - Sin URL de escena, con "reducir movimiento", ahorro de datos o equipo modesto: solo la ilustración.
 * - Con escena: la ilustración se ve mientras carga y la escena entra con un fundido.
 * - Si falla o tarda demasiado: se desmonta y queda la ilustración.
 */
export function SplineHero({ sceneUrl, timeoutMs = 8000, starters, className }: SplineHeroProps) {
  const capable = useCanUse3D();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const wants3D = Boolean(sceneUrl) && capable && status !== "failed";

  useEffect(() => {
    if (!wants3D || status !== "loading") return;
    const timer = window.setTimeout(() => setStatus((s) => (s === "loading" ? "failed" : s)), timeoutMs);
    return () => window.clearTimeout(timer);
  }, [wants3D, status, timeoutMs]);

  const ready = wants3D && status === "ready";

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn(
          "transition-opacity duration-500 ease-(--ease-out)",
          ready ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <HeroTabletop starters={starters} />
      </div>

      {wants3D ? (
        <SceneBoundary onError={() => setStatus("failed")}>
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-(--ease-out)",
              ready ? "opacity-100" : "opacity-0",
            )}
          >
            <Spline scene={sceneUrl!} onLoad={() => setStatus("ready")} />
          </div>
        </SceneBoundary>
      ) : null}
    </div>
  );
}
