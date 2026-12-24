import Image from "next/image";
import type { DishArtKind, MenuItem } from "@/data/menu";
import { DishArt } from "@/components/ui/DishArt";
import { Price, type PriceLabels } from "@/components/ui/Price";
import { cn } from "@/lib/cn";
import { MENU_LINK_PREFIX } from "./menu-links";

type FeaturedCardProps = {
  item: MenuItem;
  art: DishArtKind;
  labels: PriceLabels & { cta: string };
  className?: string;
};

/**
 * Plato destacado como renglón de carta: dibujo, nombre, descripción y precio.
 * Todo el renglón enlaza a su categoría del menú.
 * Muestra la foto del plato si existe (`item.image`) y, si no, su ilustración de línea.
 */
export function FeaturedCard({ item, art, labels, className }: FeaturedCardProps) {
  const text = item.short ?? item.description;
  return (
    <a
      href={`${MENU_LINK_PREFIX}${item.categoryId}`}
      className={cn(
        "group grid grid-cols-[4.5rem_1fr_auto] items-start gap-x-5 gap-y-2 border-t border-ink/12 py-7 sm:grid-cols-[7rem_1fr_auto] sm:gap-x-10 md:py-9",
        className,
      )}
    >
      {item.image ? (
        <Image src={item.image} alt="" width={224} height={168} className="aspect-[4/3] w-full object-cover" />
      ) : (
        <DishArt
          kind={art}
          className="h-auto w-full text-cafe transition-transform duration-300 ease-(--ease-out) [@media(hover:hover)]:group-hover:-translate-y-1"
        />
      )}
      <div className="flex flex-col gap-2">
        <h3 className="text-[1.625rem] leading-[1.1] transition-colors duration-150 group-hover:text-maiz sm:text-[2.125rem]">
          {item.name}
        </h3>
        {text ? <p className="max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">{text}</p> : null}
      </div>
      <Price item={item} labels={labels} bare className="pt-1.5 text-cafe text-right text-[1.125rem] sm:text-[1.25rem]" />
      <span className="sr-only">{labels.cta}</span>
    </a>
  );
}
