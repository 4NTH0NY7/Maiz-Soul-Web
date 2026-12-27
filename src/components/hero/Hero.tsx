import { brand } from "@/data/brand";
import { getItem, heroCoffee, menuStats } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { HeroPlates } from "./HeroPlates";
import { menuHref } from "@/components/menu/menu-links";
import { SplineHero } from "./SplineHero";

/**
 * Portada: el café de autor protagonista y Corn Ribs a la izquierda (o la escena 3D si algún día hay una),
 * titular y acción a la derecha, y debajo cifras reales de la carta.
 */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const stats = menuStats(lang);
  const coffee = getItem(lang, heroCoffee.itemId);
  const badge = { name: coffee?.name ?? "Pistachio Signature", price: coffee?.price ? formatPrice(coffee.price) : "" };

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-paper pb-14 pt-24 md:flex md:min-h-svh md:items-center md:pb-16 md:pt-28">
      {/* Ola suave detrás de la mitad inferior, como un mantel */}
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-[42%] w-full md:block text-crema-soft [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      >
        <path fill="currentColor" d="M0 120C240 40 420 40 660 110s420 100 780-30V320H0Z" />
      </svg>

      <Container className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-10 lg:gap-14">
        <SplineHero sceneUrl={brand.spline.sceneUrl} timeoutMs={brand.spline.timeoutMs} className="mx-auto w-full max-w-[21rem] sm:max-w-[26rem] md:max-w-none">
          <HeroPlates alt={t.platesAlt} badge={badge} />
        </SplineHero>

        <div className="flex flex-col gap-6 md:gap-9">
          <Reveal>
            <h1 className="max-w-[12ch] text-display">{t.title}</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[40ch] text-[1.0625rem] leading-relaxed text-ink-soft md:text-[1.1875rem]">{t.lead}</p>
          </Reveal>
          <Reveal delay={0.16} className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={menuHref(lang)} arrow>
              {t.menu}
            </ButtonLink>
            <a
              href={brand.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line inline-flex min-h-11 items-center text-[0.9375rem] font-medium tracking-[0.02em] text-cafe"
            >
              {t.directions}
            </a>
          </Reveal>

          <Reveal delay={0.24}>
            <dl className="mt-2 grid max-w-md grid-cols-3 gap-4 border-t sm:gap-6 border-ink/12 pt-7">
              {[
                [stats.dishes, t.stats.dishes],
                [stats.categories, t.stats.categories],
                [stats.signature, t.stats.signature],
              ].map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-1.5">
                  <dt className="text-[0.8125rem] leading-snug text-ink-soft sm:text-[0.875rem]">{label}</dt>
                  <dd className="font-display text-[2rem] leading-none text-maiz-deep sm:text-[2.25rem] md:text-[2.75rem]">{n}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
