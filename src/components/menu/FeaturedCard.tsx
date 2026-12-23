import Image from "next/image";
import type { DishArtKind, MenuItem } from "@/data/menu";
import { TiltCard } from "@/components/motion/TiltCard";
import { DishArt } from "@/components/ui/DishArt";
import { Price, type PriceLabels } from "@/components/ui/Price";
import { cn } from "@/lib/cn";
import { MENU_LINK_PREFIX } from "./menu-links";

type Tone = "crema" | "arepa" | "maiz" | "soft";

const tones: Record<Tone, { card: string; art: string; desc: string; cta: string }> = {
  crema: { card: "bg-crema text-ink", art: "text-maiz", desc: "text-ink/80", cta: "text-cafe" },
  arepa: { card: "bg-arepa text-ink", art: "text-cafe", desc: "text-ink/85", cta: "text-cafe" },
  maiz: { card: "on-dark bg-maiz text-crema", art: "text-arepa", desc: "text-crema", cta: "text-arepa" },
  soft: { card: "bg-crema-soft text-ink", art: "text-cafe", desc: "text-ink/80", cta: "text-maiz" },
};

type FeaturedCardProps = {
  item: MenuItem;
  art: DishArtKind;
  labels: PriceLabels & { cta: string };
  tone?: Tone;
  /** Giro de la pieza sobre la mesa (grados). Va en el contenedor, fuera del tilt. */
  rotate?: number;
  className?: string;
};

/**
 * Plato destacado: una pieza de la mesa que enlaza a su categoría del menú.
 * Muestra la foto del plato si existe (`item.image`) y, si no, su ilustración de línea.
 */
export function FeaturedCard({ item, art, labels, tone = "crema", rotate = 0, className }: FeaturedCardProps) {
  const t = tones[tone];
  return (
    <div className={cn("h-full", className)} style={{ rotate: `${rotate}deg` }}>
      <TiltCard className="h-full rounded-[14px] shadow-[0_22px_40px_-18px_rgb(0_0_0/0.55)]" options={TILT}>
        <a
          href={`${MENU_LINK_PREFIX}${item.categoryId}`}
          className={cn("group flex h-full flex-col rounded-[14px] p-5 sm:p-7", t.card)}
        >
          {item.image ? (
            <Image src={item.image} alt="" width={480} height={360} className="aspect-[4/3] w-full rounded-[8px] object-cover" />
          ) : (
            <DishArt kind={art} className={cn("h-20 w-auto self-start sm:h-24", t.art)} />
          )}
          <h3 className="mt-5 text-[1.5rem] leading-[1.05] sm:text-[2rem]">{item.name}</h3>
          {item.short ?? item.description ? (
            <p className={cn("mt-3 text-[0.96875rem] leading-relaxed", t.desc)}>{item.short ?? item.description}</p>
          ) : null}
          <div className="mt-auto flex items-end justify-between gap-3 pt-6">
            <Price item={item} labels={labels} className="font-display text-[1.75rem] leading-none sm:text-[2.25rem]" />
            <span
              className={cn(
                "text-[0.9375rem] font-medium underline decoration-current/40 underline-offset-4 max-sm:sr-only",
                t.cta,
              )}
            >
              {labels.cta}
            </span>
          </div>
        </a>
      </TiltCard>
    </div>
  );
}

/* Inclinación ambiental, sin escala: la tarjeta es un enlace, no un objeto que "salta". */
const TILT = { max: 5, scale: 1, "max-glare": 0.1 };
