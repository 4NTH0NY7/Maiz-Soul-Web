import { featured, getItem } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { FeaturedCard } from "@/components/menu/FeaturedCard";

const layout = [
  { tone: "arepa", rotate: -2, offset: "" },
  { tone: "crema", rotate: 1.5, offset: "lg:mt-14" },
  { tone: "maiz", rotate: -1, offset: "lg:mt-4" },
  { tone: "soft", rotate: 2, offset: "lg:mt-20" },
] as const;

export function Featured({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = featured
    .map((f) => ({ art: f.art, item: getItem(lang, f.id) }))
    .filter((x): x is { art: typeof x.art; item: NonNullable<typeof x.item> } => Boolean(x.item));
  const labels = { ask: dict.menu.ask, pending: dict.menu.pending, cta: dict.featured.cta };

  return (
    <section aria-labelledby="destacados-titulo" className="on-dark overflow-hidden bg-cafe py-24 text-crema md:py-32">
      <Container>
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 id="destacados-titulo" className="text-title">
            {dict.featured.title}
          </h2>
          <p className="max-w-[36ch] text-[1.125rem] text-crema/90">{dict.featured.lead}</p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          {items.map(({ item, art }, i) => {
            const l = layout[i % layout.length];
            return (
              <RevealItem key={item.id} className={l.offset}>
                <FeaturedCard item={item} art={art} labels={labels} tone={l.tone} rotate={l.rotate} />
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
