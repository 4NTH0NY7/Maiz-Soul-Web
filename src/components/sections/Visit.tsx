import { brand } from "@/data/brand";
import { social } from "@/data/social";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandMap } from "./BrandMap";

export function Visit({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.visit;
  const link = "link-line inline-flex min-h-11 items-center";
  return (
    <section id="visita" aria-labelledby="visita-titulo" className="border-t border-ink/10 bg-paper py-14 md:py-24">
      <Container className="grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <Reveal className="flex flex-col gap-10">
          <h2 id="visita-titulo" className="text-title">
            {t.title}
          </h2>

          <address className="flex flex-col gap-1 not-italic">
            <span className="font-display text-[1.75rem] leading-tight">{brand.address.street}</span>
            <span className="text-[1.125rem] text-ink-soft">
              {brand.address.city}, {brand.address.region} {brand.address.postalCode}
            </span>
          </address>

          <dl className="grid max-w-md grid-cols-[7rem_1fr] items-center border-t border-ink/15 text-[1.0625rem] [&>*]:border-b [&>*]:border-ink/10">
            <dt className="py-3 text-[0.9375rem] text-ink-soft">{t.hours}</dt>
            <dd className="py-3">
              {brand.hours.confirmed && brand.hours.rows.length
                ? brand.hours.rows.map((r) => (
                    <span key={r.days.en} className="block">
                      {r.days[lang]}: {r.time}
                    </span>
                  ))
                : t.hoursValue}
            </dd>
            <dt className="self-stretch py-3 text-[0.9375rem] text-ink-soft">{t.phone}</dt>
            <dd>
              <a href={brand.contact.phoneHref} className={link}>
                {brand.contact.phone}
              </a>
            </dd>
            <dt className="self-stretch py-3 text-[0.9375rem] text-ink-soft">{t.email}</dt>
            <dd>
              <a href={brand.contact.emailHref} className={`${link} break-all`}>
                {brand.contact.email}
              </a>
            </dd>
            <dt className="self-stretch py-3 text-[0.9375rem] text-ink-soft">{t.instagram}</dt>
            <dd>
              <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                {social.instagram.handle}
              </a>
            </dd>
          </dl>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={brand.maps.url}>{t.directions}</ButtonLink>
            <ButtonLink href={brand.contact.phoneHref} variant="line">
              {t.call}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <BrandMap
            title={`${t.map}: ${brand.address.oneLine}`}
            openLabel={t.openMap}
            className="aspect-[4/5] w-full rounded-[28px] sm:aspect-[4/3] md:aspect-auto md:h-full md:min-h-[34rem]"
          />
        </Reveal>
      </Container>
    </section>
  );
}
