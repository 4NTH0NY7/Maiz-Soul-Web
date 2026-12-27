import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Logo } from "@/components/ui/Logo";

/**
 * Sobre nosotros: quiénes son y dónde están, y el nombre de la casa leído palabra por palabra
 * junto al logo que lo lleva. Solo datos confirmados; la historia de Tía Yaya llega del cliente.
 */
export function About({ dict }: { dict: Dictionary }) {
  const t = dict.about;
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="bg-paper py-14 md:py-24">
      <Container className="grid gap-x-16 gap-y-12 md:grid-cols-2 md:items-start">
        <Reveal className="flex flex-col gap-5">
          <h2 id="nosotros-titulo" className="font-display text-[1.375rem] leading-tight text-cafe md:text-[1.625rem]">
            {t.label}
          </h2>
          <p className="max-w-[16ch] font-display text-title text-maiz-deep">{t.title}</p>
          <p className="max-w-[46ch] text-[1.125rem] leading-relaxed text-ink-soft">{t.body}</p>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal delay={0.08} className="flex flex-col gap-6">
            <Logo className="h-14 self-start text-maiz md:h-16" />
            <h3 className="text-[1rem] font-sans tracking-[0.02em] text-ink-soft">{t.nameTitle}</h3>
          </Reveal>
          <RevealGroup as="dl" className="border-t border-ink/12">
            {t.name.map((n) => (
              <RevealItem
                key={n.word}
                className="grid gap-1 border-b border-ink/12 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6"
              >
                <dt className="font-display text-[1.625rem] leading-none text-maiz">{n.word}</dt>
                <dd className="text-[1rem] leading-relaxed text-ink-soft">{n.line}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
