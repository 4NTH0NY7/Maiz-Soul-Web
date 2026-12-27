"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { brand } from "@/data/brand";
import { otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { homeHref, menuHref } from "@/components/menu/menu-links";

/** `page` dice en qué página está el visitante, para que el cambio de idioma lo deje en la misma. */
export function Header({ lang, dict, page = "home" }: { lang: Locale; dict: Dictionary; page?: "home" | "menu" }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));
  const t = dict.nav;
  const links = [
    { href: menuHref(lang), label: t.menu, hideOnPhone: false, current: page === "menu" },
    { href: homeHref(lang, "cafe"), label: t.cafe, hideOnPhone: true, current: false },
    { href: homeHref(lang, "nosotros"), label: t.about, hideOnPhone: true, current: false },
    { href: homeHref(lang, "visita"), label: t.visit, hideOnPhone: true, current: false },
  ];
  const other = otherLocale(lang);

  return (
    <header
      data-solid={solid || undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ink",
        "transition-[background-color,box-shadow,color] duration-200 ease-out",
        "data-solid:bg-paper data-solid:shadow-[0_1px_0_rgb(31_23_17/0.08)]",
      )}
    >
      <div className="relative mx-auto flex h-[4.5rem] w-full max-w-[84rem] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a href={homeHref(lang)} rel="home" className="press -m-1 rounded-md p-1" aria-label={brand.fullName}>
          <Logo className="h-10 text-maiz md:h-12" />
        </a>

        <nav aria-label={t.label} className="flex items-center gap-0.5 max-md:ml-auto sm:gap-2 md:absolute md:left-1/2 md:-translate-x-1/2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={l.current ? "page" : undefined}
              className={cn(
                "group relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] tracking-[0.02em] text-ink-soft transition-colors duration-150 hover:text-ink aria-[current=page]:text-ink",
                l.hideOnPhone && "max-sm:hidden",
              )}
            >
              {l.label}
              <span
                aria-hidden
                className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-maiz transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={page === "menu" ? menuHref(other) : homeHref(other)}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLabel}
            className="press inline-flex min-h-11 items-center px-3 text-[0.9375rem] tracking-[0.02em] text-ink-soft hover:text-ink"
          >
            <span className="sm:hidden">{other.toUpperCase()}</span>
            <span className="max-sm:hidden">{t.switchTo}</span>
          </a>
          <a
            href={brand.contact.phoneHref}
            aria-label={`${dict.hero.callTo} ${brand.contact.phone}`}
            className="press hidden min-h-11 items-center gap-2 rounded-full bg-cafe pl-4 pr-5 text-[0.9375rem] font-medium tracking-[0.02em] text-paper hover:bg-maiz-deep md:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4">
              <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
            </svg>
            {t.call}
          </a>
        </div>
      </div>
    </header>
  );
}
