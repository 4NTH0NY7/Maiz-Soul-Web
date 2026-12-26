import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

/** Instagram en una línea: el handle como titular y una frase. */
export function Social({ dict }: { dict: Dictionary }) {
  return (
    <section aria-labelledby="redes-titulo" className="bg-paper py-16 md:py-32">
      <Container>
        <Reveal className="flex flex-col gap-4 border-y border-ink/12 py-10 md:flex-row md:items-baseline md:justify-between md:gap-12">
          <h2 id="redes-titulo" className="text-title">
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line">
              {social.instagram.handle}
            </a>
          </h2>
          <p className="max-w-[40ch] text-[1.0625rem] text-ink-soft md:text-right">{dict.social.lead}</p>
        </Reveal>
      </Container>
    </section>
  );
}
