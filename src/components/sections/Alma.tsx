import { getStaples } from "@/data/menu";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { menuHref } from "@/components/menu/menu-links";
import { LightUp } from "@/components/motion/LightUp";
import { Slide, Words } from "@/components/motion/Scroll";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { formatPrice } from "@/lib/format";

/**
 * Panel de luz como los de la pared del local: marco claro, superficie crema iluminada
 * y el dibujo en verde maíz. El resplandor cálido lo pone <LightUp> al encenderse con el scroll.
 */
function LightPanel({
  src,
  ratio,
  className,
}: {
  src: string;
  ratio: string;
  className?: string;
}) {
  const mask = `url(${src}) center / contain no-repeat`;
  return (
    <span
      aria-hidden
      className={`relative block aspect-[3/4] rounded-[5px] bg-[#e9d7bb] p-[6px] shadow-[0_0_0_1px_rgb(102_66_41/0.14),0_1px_3px_rgb(102_66_41/0.1)] sm:p-[5%] sm:shadow-[0_0_0_1px_rgb(102_66_41/0.08),0_2px_6px_rgb(102_66_41/0.08)] ${className ?? ""}`}
    >
      <span className="flex size-full items-center justify-center rounded-[3px] bg-[radial-gradient(ellipse_at_50%_45%,#fffaf0_0%,#fdf1dc_70%,#f8e8cd_100%)] shadow-[inset_0_0_0_1px_rgb(102_66_41/0.08),inset_0_0_14px_rgb(241_190_113/0.3)]">
        <span
          className="block h-[70%] sm:h-[64%] bg-maiz"
          style={{ aspectRatio: ratio, mask, WebkitMask: mask }}
        />
      </span>
    </span>
  );
}

/**
 * La historia de la casa y lo que la explica: los tres maíces de los paneles del local,
 * cada uno con la comida de maíz que carga, su precio en la carta y el enlace a esa sección del menú.
 */
export function Alma({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.alma;
  const staples = getStaples(lang);

  return (
    <section
      id="alma"
      aria-labelledby="alma-titulo"
      className="bg-paper py-14 md:py-24"
    >
      <Container>
        <div className="grid gap-x-16 gap-y-6 md:grid-cols-2 md:items-end">
          <Slide from="left" distance={140}>
            <h2 id="alma-titulo" className="max-w-[16ch] text-title">
              {t.title}
            </h2>
          </Slide>
          <Slide from="right" distance={140}>
            <p className="max-w-[46ch] text-[1.125rem] leading-relaxed text-ink-soft">
              {t.p1}
            </p>
          </Slide>
        </div>

        <div className="mt-16 md:mt-24">
          <Words text={t.p2} className="max-w-[34ch] font-display text-[1.5rem] leading-snug text-cafe md:text-[1.875rem]" />
        </div>

        <RevealGroup
          as="ul"
          className="mt-10 grid gap-y-10 border-t border-ink/12 pt-10 sm:grid-cols-3 sm:gap-x-10 sm:pt-12 md:mt-12 md:gap-x-16 md:pt-16"
        >
          {staples.map((s, i) => (
            <RevealItem as="li" key={s.id} className="sm:max-w-[13rem] md:max-w-[16.5rem]">
              {/* Todo el panel lleva a su sección del menú. Nombre y precio unidos por puntos, como en la carta impresa. */}
              <a
                href={menuHref(lang, s.category)}
                className="group flex h-full gap-6 rounded-[6px] max-sm:items-start sm:flex-col sm:gap-0"
              >
                <LightUp index={i} className="w-[7.25rem] shrink-0 sm:w-full">
                  <LightPanel
                    src={s.panel.src}
                    ratio={s.panel.ratio}
                    className="w-full transition-transform duration-300 ease-(--ease-out) [@media(hover:hover)]:group-hover:-translate-y-1"
                  />
                </LightUp>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="font-display text-[1.75rem] leading-none sm:mt-8 md:text-[2rem]">{s.name}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{s.line}</p>
                  {/* "Desde" sobre el precio a la izquierda; a la derecha, un botón verde alargado con "Ver en el menú" (café al pasar el mouse). */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 pt-4 sm:pt-6">
                    <span className="flex flex-col">
                      {s.from ? (
                        <span className="text-[0.8125rem] leading-none text-ink-soft">{t.from}</span>
                      ) : null}
                      <span className="mt-1.5 font-display text-[1.625rem] leading-none tabular-nums text-cafe">
                        {formatPrice(s.price)}
                      </span>
                    </span>
                    <span className="inline-flex h-11 shrink-0 items-center rounded-full bg-maiz px-5 text-[0.875rem] font-medium whitespace-nowrap text-crema transition-colors duration-200 sm:text-[0.9375rem] [@media(hover:hover)]:group-hover:bg-cafe">
                      {t.see}
                    </span>
                  </div>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
