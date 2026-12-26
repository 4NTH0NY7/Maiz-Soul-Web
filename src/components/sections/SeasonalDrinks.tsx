import Image from "next/image";
import { getDrinks, season } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import { fill, type Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";

export function SeasonalDrinks({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const drinks = getDrinks(lang);
  const lead = drinks.find((d) => d.image);
  const seasonLabel = season.label[lang];
  const t = dict.cafe;

  return (
    <section id="cafe" aria-labelledby="cafe-titulo" className="border-t border-ink/10 bg-paper py-20 md:py-44">
      <Container className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center md:gap-24">
        {lead?.image ? (
          <Reveal>
            <figure className="mx-auto flex w-full max-w-[30rem] flex-col gap-6">
              <div className="relative p-3 sm:p-4">
                {/* Marco en arco, en línea fina, separado de la foto */}
                <div aria-hidden className="absolute inset-0 rounded-t-full border border-ink/12" />
                <TiltCard className="overflow-hidden rounded-t-full" options={TILT}>
                  <Image
                    src={lead.image.src}
                    alt={lead.image.alt}
                    width={920}
                    height={900}
                    sizes="(min-width: 768px) 30rem, 92vw"
                    className="aspect-[4/5] h-auto w-full object-cover"
                  />
                </TiltCard>
              </div>
              <figcaption className="text-center text-[0.9375rem] text-ink-soft">
                {fill(t.caption, { name: lead.name, season: seasonLabel })}
              </figcaption>
            </figure>
          </Reveal>
        ) : null}

        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-5">
            <h2 id="cafe-titulo" className="text-title">
              {t.title}
            </h2>
            <p className="max-w-[40ch] text-[1.125rem] leading-relaxed text-ink-soft">
              {fill(t.body, { season: seasonLabel })}
            </p>
          </Reveal>

          <RevealGroup as="ul" className="flex flex-col divide-y divide-ink/10 border-y border-ink/12">
            {drinks.map((d) => (
              <RevealItem as="li" key={d.id} className="flex flex-col gap-1 py-5">
                <span className="font-display text-[1.5rem] leading-tight">{d.name}</span>
                <span className="text-[1rem] text-ink-soft">{d.description}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="text-[0.9375rem] text-ink-soft">{t.foot}</p>
        </div>
      </Container>
    </section>
  );
}

/* Inclinación casi imperceptible, sin brillo ni escala: la foto se siente objeto, no truco. */
const TILT = { max: 3, scale: 1, glare: false, speed: 900 };
