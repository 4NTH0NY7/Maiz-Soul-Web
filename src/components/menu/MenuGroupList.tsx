import type { MenuGroup, MenuItem } from "@/data/menu";
import { CornMark } from "@/components/ui/CornMark";
import { Price, type PriceLabels } from "@/components/ui/Price";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

export type MenuListLabels = PriceLabels & { favorite: string; glutenFree: string };

type MenuGroupListProps = {
  group: MenuGroup;
  labels: MenuListLabels;
  className?: string;
  /** Grupo único de su categoría: sin encabezado (lo dice la pestaña) y en dos columnas en pantallas grandes. */
  solo?: boolean;
};

/** Precio sin "$", como en una carta (la sección ya dice que los precios van en dólares). */
const bare = (n: number) => formatPrice(n).replace("$", "");

/** Marcas del menú impreso: maíz = favorito de la casa, y "sin gluten". */
function Marks({ item, labels }: { item: MenuItem; labels: MenuListLabels }) {
  if (!item.favorite && !item.glutenFree) return null;
  return (
    <span className="ml-2 inline-flex translate-y-[-0.1em] items-center gap-2 align-middle">
      {item.favorite ? (
        <span title={labels.favorite} className="inline-flex text-maiz">
          <CornMark className="h-[1.05em] w-auto" strokeWidth={6} aria-hidden />
          <span className="sr-only">{labels.favorite}</span>
        </span>
      ) : null}
      {item.glutenFree ? (
        <span className="font-sans text-[0.8125rem] tracking-[0.01em] text-maiz">{labels.glutenFree}</span>
      ) : null}
    </span>
  );
}

/** Lista de platos de un grupo. Sin estado: reutilizable en /menu o en un modal de pasapalos. */
export function MenuGroupList({ group, labels, className, solo = false }: MenuGroupListProps) {
  return (
    <div className={cn("break-inside-avoid", className)}>
      {solo ? null : (
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="text-[1.5rem] leading-tight text-cafe">{group.title}</h3>
          {group.note ? <p className="text-right text-[0.9375rem] text-ink-soft">{group.note}</p> : null}
        </div>
      )}
      {solo && group.note ? <p className="mb-3 text-[0.9375rem] text-ink-soft">{group.note}</p> : null}
      <ul className={cn("flex flex-col", solo && "lg:grid lg:grid-cols-2 lg:gap-x-20")}>
        {group.items.map((item) => {
          const options = item.variants && item.variants.length > 1 ? item.variants : null;
          return (
            <li key={item.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-ink/10 py-4">
              <span className="font-display text-[1.25rem] leading-snug">
                {item.name}
                <Marks item={item} labels={labels} />
              </span>
              {options ? (
                <span />
              ) : (
                <Price item={item} labels={labels} bare className="pt-0.5 text-right text-[1.0625rem] text-cafe" />
              )}
              {item.description ? (
                <p className="col-span-2 max-w-[56ch] text-[0.96875rem] leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              ) : null}
              {options ? (
                <ul className="col-span-2 mt-1 flex flex-col gap-1">
                  {options.map((v) => (
                    <li key={v.label} className="flex items-baseline gap-3 text-[0.96875rem]">
                      <span className="text-ink-soft">{v.label}</span>
                      <span aria-hidden className="min-w-4 flex-1 translate-y-[-0.2em] border-b border-dotted border-ink/20" />
                      <span className="tabular-nums text-[1.0625rem] text-cafe">{bare(v.price)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.note ? <p className="col-span-2 text-[0.9375rem] text-maiz">{item.note}</p> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
