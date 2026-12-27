import { getMenu } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { MenuTabs } from "@/components/menu/MenuTabs";

export function MenuSection({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.menu;
  return (
    <section id="menu" aria-labelledby="menu-titulo" className="border-t border-ink/10 bg-paper py-14 md:py-24">
      <Container>
        <Reveal className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 id="menu-titulo" className="text-title">
            {t.title}
          </h2>
          <p className="max-w-[40ch] text-[1.0625rem] text-ink-soft">{t.lead}</p>
        </Reveal>
        <MenuTabs categories={getMenu(lang)} labels={{ ask: t.ask, pending: t.pending, tabs: t.tabs, favorite: t.favorite, glutenFree: t.glutenFree }} />
      </Container>
    </section>
  );
}
