import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export type PriceLabels = { ask: string; pending: string };

/**
 * Precio de un plato. Si hay variantes, las lista; si no hay precio, invita a preguntar.
 * En desarrollo, un punto marca los precios sin confirmar.
 */
export function Price({
  item,
  labels,
  className,
  bare = false,
  tone = "dark",
}: {
  item: MenuItem;
  labels: PriceLabels;
  className?: string;
  /** Sin el signo $, como en una carta (la sección ya dice que los precios van en dólares). */
  bare?: boolean;
  /** Color del texto secundario según la superficie. */
  tone?: "dark" | "light";
}) {
  const soft = tone === "light" ? "text-crema" : "text-ink-soft";
  const faint = tone === "light" ? "text-crema/50" : "text-ink/30";
  const fmt = (n: number) => (bare ? formatPrice(n).replace("$", "") : formatPrice(n));
  const pending = !item.confirmed && process.env.NODE_ENV === "development";
  const marker = pending ? (
    <span title={labels.pending} className="ml-1 inline-block size-1.5 -translate-y-2 rounded-full bg-[#c2410c]" />
  ) : null;

  if (item.variants?.length) {
    return (
      <span className={cn("tabular-nums", className)}>
        {item.variants.map((v, i) => (
          <span key={v.label} className="whitespace-nowrap">
            {i > 0 ? <span className={cn("px-2", faint)}>/</span> : null}
            <span className={soft}>{v.label}</span> {fmt(v.price)}
          </span>
        ))}
        {marker}
      </span>
    );
  }

  if (typeof item.price === "number") {
    return (
      <span className={cn("tabular-nums whitespace-nowrap", className)}>
        {fmt(item.price)}
        {marker}
      </span>
    );
  }

  return (
    <span className={cn("text-[0.9375rem]", soft, className)}>
      {labels.ask}
      {marker}
    </span>
  );
}
