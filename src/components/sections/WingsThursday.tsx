import { getItem, wingsPromo } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import { fill, type Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CornCharacter } from "@/components/ui/CornCharacter";
import { formatPrice } from "@/lib/format";

/**
 * Promoción del menú impreso ("BOGO 50% off Thursdays" junto a las Wings).
 * Se oculta con `wingsPromo.active = false` en src/data/menu.ts.
 */
export function WingsThursday({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const wings = getItem(lang, wingsPromo.itemId);
  if (!wingsPromo.active || !wings?.price) return null;
  return (
    <section aria-labelledby="jueves-titulo" className="overflow-hidden bg-arepa py-20 text-ink md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <Reveal className="flex flex-col gap-5">
          <h2 id="jueves-titulo" className="max-w-[22ch] text-title text-cafe">
            {dict.wings.title}
          </h2>
          <p className="max-w-[44ch] text-[1.1875rem] leading-relaxed text-ink/90">
            {fill(dict.wings.body, { price: formatPrice(wings.price) })}
          </p>
        </Reveal>
        <CornCharacter mood="guino" className="hidden h-56 w-auto text-cafe md:block" />
      </Container>
    </section>
  );
}
