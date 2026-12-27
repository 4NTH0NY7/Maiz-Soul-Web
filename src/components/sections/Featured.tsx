import { dishPhotos, featured, getItem } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Slide } from "@/components/motion/Scroll";
import { FeaturedCard } from "@/components/menu/FeaturedCard";
import { menuHref } from "@/components/menu/menu-links";

export function Featured({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = featured.flatMap((f) => {
    const item = getItem(lang, f.id);
    return item ? [{ item, name: f.label?.[lang] ?? item.name, photo: dishPhotos[f.id] }] : [];
  });
  const labels = { ask: dict.menu.ask, pending: dict.menu.pending, cta: dict.featured.cta };

  return (
    <section aria-labelledby="destacados-titulo" className="bg-paper py-14 md:py-24">
      <Container>
        <Slide from="left" distance={140}>
          <h2 id="destacados-titulo" className="text-title">
            {dict.featured.title}
          </h2>
        </Slide>

        <ul className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto max-sm:-mx-5 max-sm:scroll-px-5 max-sm:px-5 max-sm:pb-4 max-sm:pt-14 sm:mt-24 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-20 sm:overflow-visible lg:grid-cols-4">
          {items.map(({ item, name, photo }, i) => (
            <li key={item.id} className="max-sm:w-[78%] max-sm:shrink-0 max-sm:snap-start">
              <Slide from="up" distance={70 + i * 45} className="h-full">
                <FeaturedCard item={item} name={name} photo={photo} labels={labels} href={menuHref(lang, item.categoryId)} />
              </Slide>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
