import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export type PriceLabels = { ask: string; pending: string };

/**
 * Precio de un plato. Si hay variantes, las lista; si no hay precio, invita a preguntar.
 * En desarrollo, un punto marca los precios sin confirmar.
 */
export function Price({ item, labels, className }: { item: MenuItem; labels: PriceLabels; className?: string }) {
  const pending = !item.confirmed && process.env.NODE_ENV === "development";
  const marker = pending ? (
    <span title={labels.pending} className="ml-1 inline-block size-1.5 -translate-y-2 rounded-full bg-[#c2410c]" />
  ) : null;

  if (item.variants?.length) {
    return (
      <span className={cn("tabular-nums", className)}>
        {item.variants.map((v, i) => (
          <span key={v.label} className="whitespace-nowrap">
            {i > 0 ? <span className="px-1.5 opacity-50">/</span> : null}
            <span className="opacity-80">{v.label}</span> {formatPrice(v.price)}
          </span>
        ))}
        {marker}
      </span>
    );
  }

  if (typeof item.price === "number") {
    return (
      <span className={cn("tabular-nums whitespace-nowrap", className)}>
        {formatPrice(item.price)}
        {marker}
      </span>
    );
  }

  return (
    <span className={cn("text-[0.9375rem] opacity-80", className)}>
      {labels.ask}
      {marker}
    </span>
  );
}
