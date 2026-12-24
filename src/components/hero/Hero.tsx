import { brand } from "@/data/brand";
import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { SplineHero } from "./SplineHero";

/**
 * Portada sobre crema: titular a la izquierda y, a la derecha,
 * el arco de luz con el maíz (o la escena 3D si algún día hay una).
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  const v = dict.visit;

  return (
    <section id="inicio" className="relative flex min-h-svh flex-col overflow-hidden bg-paper pt-28 md:pt-32">
      <Container className="grid flex-1 items-center gap-12 pb-16 md:grid-cols-[1.3fr_1fr] md:gap-20 md:pb-20">
        <div className="flex flex-col gap-8 md:gap-10">
          <Reveal>
            <h1 className="max-w-[12ch] text-display">{t.title}</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[38ch] text-[1.125rem] leading-relaxed text-ink-soft md:text-[1.25rem]">{t.lead}</p>
          </Reveal>
          <Reveal delay={0.16} className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href="#menu">
              {t.menu}
            </ButtonLink>
            <a
              href={brand.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line inline-flex min-h-11 items-center text-[0.9375rem] font-medium tracking-[0.02em]"
            >
              {t.directions}
            </a>
          </Reveal>
        </div>

        <SplineHero
          sceneUrl={brand.spline.sceneUrl}
          timeoutMs={brand.spline.timeoutMs}
          className="mx-auto w-full max-w-[15rem] max-md:-order-1 md:max-w-[26rem]"
        />
      </Container>

      <Container>
        <dl className="grid grid-cols-1 gap-y-3 border-t border-ink/12 py-6 text-[0.9375rem] sm:grid-cols-3 sm:gap-x-8">
          <div className="flex flex-col">
            <dt className="text-ink-soft">{v.addressLabel}</dt>
            <dd>
              <a href={brand.maps.url} target="_blank" rel="noopener noreferrer" className="link-line">
                {brand.address.oneLine}
              </a>
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-ink-soft">{v.phone}</dt>
            <dd>
              <a href={brand.contact.phoneHref} className="link-line">
                {brand.contact.phone}
              </a>
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-ink-soft">{v.instagram}</dt>
            <dd>
              <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line">
                {social.instagram.handle}
              </a>
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
