"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { brand } from "@/data/brand";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { menuHref } from "@/components/menu/menu-links";
import { cn } from "@/lib/cn";

/**
 * Barra fija inferior en móvil: Menú · Cómo llegar · Llamar.
 * Aparece cuando el hero (con sus propios botones) ya salió de pantalla.
 */
export function MobileActionBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { scrollY } = useScroll();
  const [shown, setShown] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShown(y > window.innerHeight * 0.9));
  const t = dict.bar;
  const item = "press flex min-h-12 flex-1 items-center justify-center rounded-full text-[0.9375rem] font-medium";

  return (
    <nav
      aria-label={t.label}
      data-shown={shown || undefined}
      inert={!shown}
      className={cn(
        "on-dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-1.5 rounded-full bg-cafe p-1.5 text-paper shadow-[0_12px_28px_-10px_rgb(31_23_17/0.45)] md:hidden",
        "translate-y-[calc(100%+1.5rem)] opacity-0 transition-[transform,opacity] duration-300 ease-out",
        "data-shown:translate-y-0 data-shown:opacity-100",
        "motion-reduce:translate-y-0 motion-reduce:transition-opacity",
      )}
    >
      <a href={menuHref(lang)} className={item}>
        {t.menu}
      </a>
      <a href={brand.maps.url} target="_blank" rel="noopener noreferrer" className={item}>
        {t.directions}
      </a>
      <a href={brand.contact.phoneHref} className={cn(item, "bg-paper text-ink")}>
        {t.call}
      </a>
    </nav>
  );
}
