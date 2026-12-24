import type { MenuGroup } from "@/data/menu";
import { Price, type PriceLabels } from "@/components/ui/Price";
import { cn } from "@/lib/cn";

type MenuGroupListProps = {
  group: MenuGroup;
  labels: PriceLabels;
  className?: string;
  /** Grupo único de su categoría: sin encabezado (lo dice la pestaña) y en dos columnas en pantallas grandes. */
  solo?: boolean;
};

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
      <ul className={cn("flex flex-col", solo && "lg:grid lg:grid-cols-2 lg:gap-x-20")}>
        {group.items.map((item) => (
          <li key={item.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-ink/10 py-4">
            <span className="font-display text-[1.25rem] leading-snug">{item.name}</span>
            <Price item={item} labels={labels} bare className="pt-0.5 text-right text-cafe text-[1.0625rem]" />
            {item.description ? (
              <p className="col-span-2 max-w-[56ch] text-[0.96875rem] leading-relaxed text-ink-soft">{item.description}</p>
            ) : null}
            {item.note ? <p className="col-span-2 text-[0.9375rem] text-maiz">{item.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
