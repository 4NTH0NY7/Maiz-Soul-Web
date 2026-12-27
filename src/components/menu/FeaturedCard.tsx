import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { ArrowIcon } from "@/components/ui/Button";
import { Price, type PriceLabels } from "@/components/ui/Price";
import { cn } from "@/lib/cn";
import { Spin } from "@/components/motion/Scroll";

type FeaturedCardProps = {
  item: MenuItem;
  name: string;
  photo: { src: string; width: number; height: number };
  labels: PriceLabels & { cta: string };
  href: string;
  className?: string;
};

/**
 * Tarjeta de plato: la foto real sale por encima de la tarjeta; nombre, descripción y precio debajo.
 * Toda la tarjeta enlaza a su categoría del menú.
 */
export function FeaturedCard({ item, name, photo, labels, href, className }: FeaturedCardProps) {
  const text = item.short ?? item.description;
  return (
    <a
      href={href}
      className={cn(
        "group relative flex h-full flex-col rounded-[28px] bg-crema-soft px-6 pb-6 pt-[8.5rem] sm:pt-[9.5rem] shadow-[0_1px_0_rgb(35_32_27/0.06)] transition-shadow duration-300 [@media(hover:hover)]:hover:shadow-[0_24px_48px_-28px_rgb(43_28_18/0.35)] sm:px-7",
        className,
      )}
    >
      <div className="absolute inset-x-5 -top-10 flex h-40 sm:h-44 items-center justify-center">
        <Spin className="size-full">
          <Image
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            sizes="16rem"
            className="size-full object-contain drop-shadow-[0_20px_18px_rgb(43_28_18/0.25)] transition-transform duration-500 ease-(--ease-out) [@media(hover:hover)]:group-hover:-translate-y-1.5 [@media(hover:hover)]:group-hover:rotate-[-4deg]"
          />
        </Spin>
      </div>

      <h3 className="text-[1.5rem] leading-[1.1] text-ink">{name}</h3>
      {text ? <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{text}</p> : null}

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <Price item={item} labels={labels} className="font-display text-[1.625rem] leading-none text-cafe" />
        <span
          aria-hidden
          className="flex size-11 items-center justify-center rounded-full bg-maiz-deep text-paper transition-colors duration-200 group-hover:bg-cafe"
        >
          <ArrowIcon className="size-4" />
        </span>
      </div>
      <span className="sr-only">{labels.cta}</span>
    </a>
  );
}
