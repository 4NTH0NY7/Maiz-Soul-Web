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
    <section id="cafe" aria-labelledby="cafe-titulo" className="on-dark bg-cafe-deep py-24 text-crema md:py-36">
      <Container className="grid gap-14 md:grid-cols-[1fr_1fr] md:items-center md:gap-20">
        {lead?.image ? (
          <Reveal>
            <figure className="flex flex-col gap-4" style={{ rotate: "-1.5deg" }}>
              <TiltCard className="overflow-hidden rounded-[14px] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)]">
                <Image
                  src={lead.image.src}
                  alt={lead.image.alt}
                  width={920}
                  height={900}
                  sizes="(min-width: 768px) 42vw, 92vw"
                  className="h-auto w-full"
                />
              </TiltCard>
              <figcaption className="text-[0.9375rem] text-crema/80">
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
            <p className="max-w-[42ch] text-[1.1875rem] leading-relaxed text-crema/90">
              {fill(t.body, { season: seasonLabel })}
            </p>
          </Reveal>

          <RevealGroup as="ul" className="flex flex-col divide-y divide-crema/15 border-y border-crema/15">
            {drinks.map((d) => (
              <RevealItem as="li" key={d.id} className="flex flex-col gap-1 py-4">
                <span className="font-display text-[1.5rem] leading-tight text-arepa">{d.name}</span>
                <span className="text-[1rem] text-crema/85">{d.description}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="text-[0.9375rem] text-crema/75">{t.foot}</p>
        </div>
      </Container>
    </section>
  );
}
