"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { MenuCategory } from "@/data/menu";
import type { MenuListLabels } from "./MenuGroupList";
import { cn } from "@/lib/cn";
import { MenuGroupList } from "./MenuGroupList";
import { MENU_LINK_PREFIX } from "./menu-links";

const tabClass =
  "flex min-h-12 shrink-0 items-center whitespace-nowrap text-[0.9375rem] font-medium tracking-[0.02em]";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;


type MenuTabsProps = {
  categories: MenuCategory[];
  labels: MenuListLabels & { tabs: string };
  /** id de la sección que contiene el menú, para llevar la vista hasta ella. */
  sectionId?: string;
};

/**
 * Pestañas del menú.
 * - Indicador: copia de la lista en estado activo recortada con clip-path (fondo y texto cambian a la vez).
 * - La barra queda fija bajo el encabezado mientras se lee la categoría.
 * - Cualquier enlace a "#menu-<id>" en la página abre esa categoría.
 */
export function MenuTabs({ categories, labels, sectionId = "menu" }: MenuTabsProps) {
  const [active, setActive] = useState(categories[0]?.id);
  const reduce = useReducedMotion();
  const baseId = useId();
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const placedOnce = useRef(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const copy = copyRef.current;
    const tab = active ? tabRefs.current.get(active) : undefined;
    if (!track || !copy || !tab) return;

    const place = () => {
      const left = tab.offsetLeft - copy.offsetLeft;
      const right = copy.offsetWidth - left - tab.offsetWidth;
      copy.style.clipPath = `inset(0 ${right}px 0 ${left}px)`;
    };

    if (!placedOnce.current) {
      // Primera colocación sin transición: el indicador no "viaja" al cargar.
      copy.style.transition = "none";
      place();
      void copy.offsetWidth;
      copy.style.transition = "";
      placedOnce.current = true;
    } else {
      place();
    }
    const ro = new ResizeObserver(place);
    ro.observe(track);
    return () => ro.disconnect();
  }, [active]);

  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  /** Si el inicio del panel quedó por encima de la barra fija, lo trae de vuelta. */
  const keepPanelInView = () => {
    const panel = panelRef.current;
    const bar = stickyRef.current;
    if (!panel || !bar) return;
    const barBottom = bar.getBoundingClientRect().bottom;
    const top = panel.getBoundingClientRect().top;
    if (top < barBottom) window.scrollTo({ top: window.scrollY + top - barBottom - 16, behavior });
  };

  const select = (id: string, opts: { focus?: boolean; reveal?: boolean } = {}) => {
    if (!categories.some((c) => c.id === id)) return;
    setActive(id);
    const tab = tabRefs.current.get(id);
    tab?.scrollIntoView({ block: "nearest", inline: "center", behavior });
    if (opts.focus) tab?.focus({ preventScroll: true });
    if (opts.reveal) document.getElementById(sectionId)?.scrollIntoView({ behavior, block: "start" });
    else keepPanelInView();
  };

  const openFromLink = useEffectEvent((id: string) => select(id, { reveal: true }));

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(`a[href^="${MENU_LINK_PREFIX}"]`);
      if (!a) return;
      e.preventDefault();
      openFromLink(a.getAttribute("href")!.slice(MENU_LINK_PREFIX.length));
    };
    document.addEventListener("click", onClick);
    // Llegada directa con /es#menu-entradas
    let frame = 0;
    if (location.hash.startsWith(MENU_LINK_PREFIX)) {
      const id = location.hash.slice(MENU_LINK_PREFIX.length);
      frame = requestAnimationFrame(() => openFromLink(id));
    }
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = categories.findIndex((c) => c.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % categories.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + categories.length) % categories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categories.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(categories[next].id, { focus: true });
  };

  const current = categories.find((c) => c.id === active) ?? categories[0];
  if (!current) return null;
  const solo = current.groups.length === 1;

  return (
    <div>
      <div ref={stickyRef} className="sticky top-[4.5rem] z-20 -mx-5 bg-paper px-5 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-6 after:bg-linear-to-b after:from-paper after:to-transparent sm:mx-0 sm:px-0">
        <div className="no-scrollbar overflow-x-auto max-sm:[mask-image:linear-gradient(to_right,black_88%,transparent)]">
          <div ref={trackRef} className="relative min-w-full w-max">
            <div
              role="tablist"
              aria-label={labels.tabs}
              className="flex gap-7 border-b border-ink/15 sm:gap-10"
              onKeyDown={onKeyDown}
            >
              {categories.map((c) => (
                <button
                  key={c.id}
                  ref={(el) => {
                    if (el) tabRefs.current.set(c.id, el);
                    else tabRefs.current.delete(c.id);
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${c.id}`}
                  aria-selected={c.id === active}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={c.id === active ? 0 : -1}
                  onClick={() => select(c.id)}
                  className={cn(tabClass, "text-ink-soft transition-colors duration-150 hover:text-ink")}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Copia en estado activo, revelada por clip-path */}
            <div
              ref={copyRef}
              aria-hidden
              style={{ clipPath: "inset(0 100% 0 0)" }}
              className="pointer-events-none absolute inset-0 flex gap-7 text-ink transition-[clip-path] duration-[250ms] ease-(--ease-in-out) sm:gap-10"
            >
              {categories.map((c) => (
                <span key={c.id} className={cn(tabClass, "shadow-[inset_0_-1.5px_0_var(--color-maiz)]")}>
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={panelRef}
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${current.id}`}
        className="relative mt-12"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } }}
          >
            {current.intro ? <p className="mb-10 max-w-[52ch] text-[1.0625rem] text-ink-soft">{current.intro}</p> : null}
            {solo ? (
              <MenuGroupList group={current.groups[0]} labels={labels} solo />
            ) : (
              <div className="columns-1 gap-x-20 [column-fill:balance] lg:columns-2 [&>*]:mb-14">
                {current.groups.map((g) => (
                  <MenuGroupList key={g.id} group={g} labels={labels} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
