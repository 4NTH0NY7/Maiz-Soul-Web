"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { brand } from "@/data/brand";
import { otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));
  const t = dict.nav;
  const links = [
    { href: "#menu", label: t.menu, hideOnPhone: false },
    { href: "#cafe", label: t.cafe, hideOnPhone: true },
    { href: "#visita", label: t.visit, hideOnPhone: true },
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
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[84rem] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a href="#inicio" rel="home" className="press -m-1 rounded-md p-1" aria-label={brand.fullName}>
          <Logo compact className="text-maiz-deep" />
        </a>

        <nav aria-label={t.label} className="flex items-center gap-0.5 sm:gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "group relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium tracking-[0.02em]",
                l.hideOnPhone && "max-sm:hidden",
              )}
            >
              {l.label}
              <span
                aria-hidden
                className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-current transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>
          ))}
          <a
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLabel}
            className="press inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium tracking-[0.02em] opacity-75 hover:opacity-100"
          >
            <span className="sm:hidden">{other.toUpperCase()}</span>
            <span className="max-sm:hidden">{t.switchTo}</span>
          </a>
          <a
            href={brand.contact.phoneHref}
            className="press ml-2 hidden min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-medium tracking-[0.02em] ring-1 ring-inset ring-current/30 hover:ring-current md:inline-flex"
          >
            {brand.contact.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
