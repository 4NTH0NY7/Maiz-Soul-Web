import { brand } from "@/data/brand";
import { getItem } from "@/data/menu";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SplineHero } from "./SplineHero";
import type { TabletopStarter } from "./HeroTabletop";

export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  // Los nombres del menú impreso van en inglés en ambos idiomas.
  const starters = ["corn-ribs", "soul-desgranado", "pork-belly"]
    .map((id) => getItem("en", id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i?.price))
    .map<TabletopStarter>((i) => ({ id: i.id, name: i.name, price: i.price! }));

  return (
    <section id="inicio" className="on-dark relative overflow-hidden bg-maiz pb-14 pt-28 text-crema md:pb-20 md:pt-32">
      <Container className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
        <div className="flex flex-col gap-7 md:order-2">
          <h1 className="text-display text-crema">{t.title}</h1>
          <p className="max-w-[34ch] text-[1.1875rem] leading-relaxed text-crema md:text-[1.3125rem]">{t.lead}</p>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="#menu">{t.menu}</ButtonLink>
            <ButtonLink href={brand.maps.url} variant="ghost-light">
              {t.directions}
            </ButtonLink>
          </div>
          <a
            href={brand.contact.phoneHref}
            className="inline-flex min-h-11 w-fit items-center text-[1rem] text-crema underline decoration-crema/40 underline-offset-4 hover:text-arepa md:hidden"
          >
            {t.callTo} {brand.contact.phone}
          </a>
        </div>

        <SplineHero
          sceneUrl={brand.spline.sceneUrl}
          timeoutMs={brand.spline.timeoutMs}
          starters={starters}
          className="md:order-1"
        />
      </Container>
    </section>
  );
}
