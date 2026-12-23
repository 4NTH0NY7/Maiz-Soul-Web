import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/** Banda compacta de Instagram: el handle a tamaño cartel, una línea y el botón. */
export function Social({ dict }: { dict: Dictionary }) {
  return (
    <section aria-labelledby="redes-titulo" className="bg-crema py-16 md:py-20">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-4">
            <h2 id="redes-titulo" className="text-[clamp(2.4rem,1.2rem+5vw,6rem)] leading-[0.95] text-cafe">
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="decoration-arepa decoration-[0.06em] underline-offset-[0.12em] hover:underline"
              >
                {social.instagram.handle}
              </a>
            </h2>
            <p className="max-w-[44ch] text-[1.125rem] leading-relaxed text-ink/85">{dict.social.lead}</p>
          </div>
          <div className="shrink-0">
            <ButtonLink href={social.instagram.url} variant="maiz">
              {dict.social.cta}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
