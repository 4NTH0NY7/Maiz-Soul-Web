import { getMenu } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Cascade } from "@/components/motion/Cascade";
import { menuHref } from "@/components/menu/menu-links";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";

/**
 * El menú en la landing, en corto: sus secciones como índice. Cada una abre la página del menú
 * en esa pestaña; la carta completa vive en /[lang]/menu/ para no cargar la landing.
 */
export function MenuTeaser({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.menu;
  const menu = getMenu(lang);
  const sections = menu.map((c) => ({
    id: c.id,
    label: c.label,
    count: c.groups.filter((g) => g.kind !== "addon").reduce((n, g) => n + g.items.length, 0),
  }));

  return (
    <section id="menu" aria-labelledby="menu-titulo" className="border-t border-ink/10 bg-paper py-14 md:py-24">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-4">
            <h2 id="menu-titulo" className="text-title">
              {t.title}
            </h2>
            <p className="max-w-[40ch] text-[1.0625rem] text-ink-soft">{t.teaser.replace("{n}", String(menu.length))}</p>
          </div>
          <ButtonLink href={menuHref(lang)} arrow className="self-start md:self-auto">
            {t.full}
          </ButtonLink>
        </Reveal>

        <Cascade
          cols={COLS}
          itemClassName="border-b border-ink/12"
          className="mt-10 grid border-t border-ink/12 sm:grid-cols-2 sm:gap-x-10 md:mt-14 lg:grid-cols-3 lg:gap-x-16"
        >
          {sections.map((s) => (
            <div key={s.id}>
              <a href={menuHref(lang, s.id)} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                <span className="flex flex-col gap-1">
                  <span className="font-display text-[1.375rem] leading-tight text-ink transition-colors duration-200 [@media(hover:hover)]:group-hover:text-maiz">
                    {s.label}
                  </span>
                  <span className="text-[0.875rem] leading-none text-ink-soft">{t.count.replace("{n}", String(s.count))}</span>
                </span>
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full text-cafe ring-1 ring-inset ring-cafe/25 transition-[background-color,color,box-shadow] duration-200 [@media(hover:hover)]:group-hover:bg-maiz [@media(hover:hover)]:group-hover:text-crema [@media(hover:hover)]:group-hover:ring-maiz"
                >
                  <ArrowIcon className="size-3.5" />
                </span>
              </a>
            </div>
          ))}
        </Cascade>
      </Container>
    </section>
  );
}

/* Columnas del índice; deben coincidir con grid / sm:grid-cols-2 / lg:grid-cols-3. */
const COLS = { base: 1, at: [["(min-width: 64rem)", 3], ["(min-width: 40rem)", 2]] as [string, number][] };
