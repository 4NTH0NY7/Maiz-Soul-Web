import Image from "next/image";
import { getSignatureCoffee, season } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import { fill, type Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { menuHref } from "@/components/menu/menu-links";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Slide, Unveil } from "@/components/motion/Scroll";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollZoom } from "@/components/motion/ScrollZoom";
import { formatPrice } from "@/lib/format";

/**
 * Café: la bebida de temporada en el arco (foto real) y el café de autor de la casa,
 * con su precio único. Enlaza a la pestaña de café del menú.
 */
export function SeasonalDrinks({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const coffees = getSignatureCoffee(lang);
  const prices = [...new Set(coffees.map((c) => c.price).filter((p): p is number => typeof p === "number"))];
  const single = prices.length === 1 ? formatPrice(prices[0]) : null;
  const seasonLabel = season.label[lang];
  const t = dict.cafe;
  const lead = season.active ? season.drink : null;

  return (
    <section id="cafe" aria-labelledby="cafe-titulo" className="border-t border-ink/10 bg-paper py-14 md:py-24">
      <Container className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center md:gap-24">
        {lead ? (
          <Reveal>
            <figure className="mx-auto flex w-full max-w-[30rem] flex-col gap-6">
              <div className="relative p-3 sm:p-4">
                {/* Marco en arco, en línea fina, separado de la foto */}
                <div aria-hidden className="absolute inset-0 rounded-t-full border border-ink/12" />
                <TiltCard className="overflow-hidden rounded-t-full" options={TILT}>
                  <ScrollZoom>
                    <Image
                      src={lead.image.src}
                      alt={lead.image.alt[lang]}
                      width={920}
                      height={900}
                      sizes="(min-width: 768px) 30rem, 92vw"
                      className="aspect-[4/5] h-auto w-full object-cover"
                    />
                  </ScrollZoom>
                </TiltCard>
              </div>
              <figcaption className="text-center text-[0.9375rem] text-ink-soft">
                {fill(t.caption, { name: lead.name, season: seasonLabel })}
              </figcaption>
            </figure>
          </Reveal>
        ) : null}

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <Unveil>
              <h2 id="cafe-titulo" className="text-title">
                {t.title}
              </h2>
            </Unveil>
            <Slide from="up" distance={40}>
              <p className="max-w-[42ch] text-[1.125rem] leading-relaxed text-ink-soft">
                {fill(t.body, { season: seasonLabel })}
              </p>
            </Slide>
          </div>

          <div className="border-y border-ink/12 py-6">
            {single ? (
              <p className="mb-4 font-display text-[1.375rem] leading-none text-cafe">{fill(t.price, { price: single })}</p>
            ) : null}
            <RevealGroup as="ul" className="grid grid-cols-2 gap-x-5 gap-y-3 sm:gap-x-8">
              {coffees.map((c) => (
                <RevealItem as="li" key={c.id}>
                  <span className="block font-display text-[1.0625rem] leading-snug sm:text-[1.25rem]">{c.name}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <a
            href={menuHref(lang, "cafe")}
            className="inline-flex h-11 shrink-0 items-center self-start rounded-full bg-maiz px-6 text-[0.9375rem] font-medium whitespace-nowrap text-crema transition-colors duration-200 [@media(hover:hover)]:hover:bg-cafe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maiz"
          >
            {t.more}
          </a>
        </div>
      </Container>
    </section>
  );
}

/* Inclinación casi imperceptible, sin brillo ni escala: la foto se siente objeto, no truco. */
const TILT = { max: 3, scale: 1, glare: false, speed: 900 };
