"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MapLibreMap, StyleSpecification, LayerSpecification } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import { brand } from "@/data/brand";
import { cn } from "@/lib/cn";

/*
 * Mapa propio en los colores de la casa: MapLibre con datos de OpenStreetMap (OpenFreeMap, sin clave).
 * Se carga solo cuando la sección se acerca a la pantalla. Mientras carga, o si el navegador
 * no tiene WebGL, queda visible la tarjeta con la dirección y el enlace para abrir el mapa.
 */

const C = {
  ground: "#efe5d4",
  block: "#ebe0cd",
  park: "#dfe0c4",
  water: "#d6dbc9",
  building: "#e3d5bf",
  buildingLine: "#d8c8ae",
  road: "#faf5ec",
  roadMajor: "#fdf9f2",
  casing: "#e0d2bb",
  rail: "#cbbca4",
  label: "#635a4f",
  halo: "#f3eadb",
};

const HIDE = /shield|boundary|airport|aeroway|label_country|label_state|ice_shelf|glacier|ne2_shaded/;

/** Recolorea el estilo "positron" con la paleta de la marca y quita lo que sobra. */
function brandStyle(style: StyleSpecification): StyleSpecification {
  const layers = style.layers
    .filter((l) => !HIDE.test(l.id) && !("source" in l && l.source === "ne2_shaded"))
    .map((l): LayerSpecification => {
      const paint: Record<string, unknown> = { ...(("paint" in l && l.paint) || {}) };
      const id = l.id;
      if (l.type === "background") paint["background-color"] = C.ground;
      if (l.type === "fill") {
        paint["fill-color"] = /water/.test(id)
          ? C.water
          : /park|wood/.test(id)
            ? C.park
            : /building/.test(id)
              ? C.building
              : C.block;
        if (/building/.test(id)) paint["fill-outline-color"] = C.buildingLine;
        if (/residential/.test(id)) paint["fill-opacity"] = 0.6;
      }
      if (l.type === "line") {
        if (/rail/.test(id)) paint["line-color"] = C.rail;
        else if (/waterway/.test(id)) paint["line-color"] = C.water;
        else if (/casing/.test(id)) paint["line-color"] = C.casing;
        else if (/major|motorway/.test(id)) paint["line-color"] = C.roadMajor;
        else paint["line-color"] = C.road;
      }
      if (l.type === "symbol") {
        paint["text-color"] = C.label;
        paint["text-halo-color"] = C.halo;
        paint["text-halo-width"] = 1.4;
      }
      return { ...l, paint } as LayerSpecification;
    });
  return { ...style, layers };
}

function makeMarker(label: string) {
  const el = document.createElement("div");
  el.className = "brand-pin";
  el.setAttribute("aria-hidden", "true");
  const dot = document.createElement("span");
  dot.className = "brand-pin-dot";
  const name = document.createElement("span");
  name.className = "brand-pin-name";
  name.textContent = label;
  el.append(dot, name);
  return el;
}

type BrandMapProps = { title: string; openLabel: string; className?: string };

export function BrandMap({ title, openLabel, className }: BrandMapProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    let map: MapLibreMap | undefined;
    let cancelled = false;

    const start = async () => {
      try {
        const [{ default: maplibregl }, style] = await Promise.all([
          import("maplibre-gl"),
          fetch(brand.map.style).then((r) => {
            if (!r.ok) throw new Error(`style ${r.status}`);
            return r.json() as Promise<StyleSpecification>;
          }),
        ]);
        if (cancelled) return;
        const { lng, lat, zoom } = brand.map;
        map = new maplibregl.Map({
          container: canvas,
          style: brandStyle(style),
          center: [lng, lat],
          zoom,
          minZoom: 12,
          maxZoom: 18.5,
          attributionControl: { compact: true },
          cooperativeGestures: true,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
        });
        map.touchZoomRotate.disableRotation();
        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
        new maplibregl.Marker({ element: makeMarker(brand.name), anchor: "left", offset: [-9, 0] })
          .setLngLat([lng, lat])
          .addTo(map);
        map.once("load", () => !cancelled && setStatus("ready"));
        map.on("error", (e) => {
          // Un mosaico que falla no tumba el mapa; solo si nunca llegó a cargar.
          if (!map?.loaded() && !cancelled && /style|WebGL/i.test(String(e.error?.message))) setStatus("failed");
        });
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void start();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(box);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div ref={boxRef} className={cn("brand-map relative isolate overflow-hidden bg-[#efe5d4]", className)}>
      {/* Respaldo: visible mientras carga o si el mapa no puede mostrarse */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-start justify-end gap-2 p-6 transition-opacity duration-500",
          status === "ready" && "pointer-events-none opacity-0",
        )}
      >
        <span className="font-display text-[1.5rem] leading-tight">{brand.address.oneLine}</span>
        <a
          href={brand.maps.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link-line inline-flex min-h-11 items-center"
        >
          {openLabel}
        </a>
      </div>
      <div
        ref={canvasRef}
        role="region"
        aria-label={title}
        className={cn(
          "absolute inset-0 transition-opacity duration-700 ease-(--ease-out)",
          status === "ready" ? "opacity-100" : "opacity-0",
          status === "failed" && "hidden",
        )}
      />
    </div>
  );
}
