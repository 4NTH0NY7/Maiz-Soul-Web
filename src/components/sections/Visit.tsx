import { brand } from "@/data/brand";
import { social } from "@/data/social";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function Visit({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.visit;
  const link = "inline-flex min-h-11 items-center hover:text-arepa";
  return (
    <section id="visita" aria-labelledby="visita-titulo" className="on-dark bg-maiz py-24 text-crema md:py-32">
      <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <Reveal className="flex flex-col gap-8">
          <h2 id="visita-titulo" className="text-title">
            {t.title}
          </h2>

          <address className="flex flex-col gap-1 not-italic">
            <span className="font-display text-[1.75rem] leading-tight">{brand.address.street}</span>
            <span className="text-[1.125rem]">
              {brand.address.city}, {brand.address.region} {brand.address.postalCode}
            </span>
          </address>

          <dl className="grid max-w-md grid-cols-[auto_1fr] items-center gap-x-8 border-t border-crema/25 pt-4 text-[1.0625rem]">
            <dt className="py-2.5 text-[0.9375rem] font-medium tracking-[0.01em]">{t.hours}</dt>
            <dd className="py-2.5">
              {brand.hours.confirmed && brand.hours.rows.length
                ? brand.hours.rows.map((r) => (
                    <span key={r.days.en} className="block">
                      {r.days[lang]}: {r.time}
                    </span>
                  ))
                : t.hoursValue}
            </dd>
            <dt className="text-[0.9375rem] font-medium tracking-[0.01em]">{t.phone}</dt>
            <dd>
              <a href={brand.contact.phoneHref} className={link}>
                {brand.contact.phone}
              </a>
            </dd>
            <dt className="text-[0.9375rem] font-medium tracking-[0.01em]">{t.email}</dt>
            <dd>
              <a href={brand.contact.emailHref} className={`${link} break-all`}>
                {brand.contact.email}
              </a>
            </dd>
            <dt className="text-[0.9375rem] font-medium tracking-[0.01em]">{t.instagram}</dt>
            <dd>
              <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
                {social.instagram.handle}
              </a>
            </dd>
          </dl>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={brand.maps.url}>{t.directions}</ButtonLink>
            <ButtonLink href={brand.contact.phoneHref} variant="ghost-light">
              {t.call}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="relative min-h-[22rem] overflow-hidden rounded-[18px] bg-maiz-deep md:min-h-full">
          {/* Respaldo visible mientras carga el mapa o si el navegador lo bloquea */}
          <div className="absolute inset-0 flex flex-col items-start justify-end gap-2 p-6">
            <span className="font-display text-[1.5rem] leading-tight">{brand.address.oneLine}</span>
            <a href={brand.maps.url} target="_blank" rel="noopener noreferrer" className={`${link} underline underline-offset-4`}>
              {t.openMap}
            </a>
          </div>
          <iframe
            title={`${t.map}: ${brand.address.oneLine}`}
            src={brand.maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative size-full min-h-[22rem] border-0"
          />
        </Reveal>
      </Container>
    </section>
  );
}
