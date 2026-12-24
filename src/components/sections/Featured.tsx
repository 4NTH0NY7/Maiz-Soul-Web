import { featured, getItem } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { FeaturedCard } from "@/components/menu/FeaturedCard";

export function Featured({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = featured
    .map((f) => ({ art: f.art, item: getItem(lang, f.id) }))
    .filter((x): x is { art: typeof x.art; item: NonNullable<typeof x.item> } => Boolean(x.item));
  const labels = { ask: dict.menu.ask, pending: dict.menu.pending, cta: dict.featured.cta };

  return (
    <section aria-labelledby="destacados-titulo" className="bg-paper py-28 md:py-40">
      <Container className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
        <Reveal className="flex flex-col gap-5 md:sticky md:top-32 md:self-start">
          <h2 id="destacados-titulo" className="text-title">
            {dict.featured.title}
          </h2>
          <p className="max-w-[32ch] text-[1.0625rem] text-ink-soft">{dict.featured.lead}</p>
        </Reveal>

        <RevealGroup as="ul" className="border-b border-ink/12">
          {items.map(({ item, art }) => (
            <RevealItem as="li" key={item.id}>
              <FeaturedCard item={item} art={art} labels={labels} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
