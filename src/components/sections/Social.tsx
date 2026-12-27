import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Unveil } from "@/components/motion/Scroll";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Instagram: la invitación a seguir, el handle como titular y el botón. */
export function Social({ dict }: { dict: Dictionary }) {
  const t = dict.social;
  return (
    <section aria-labelledby="redes-titulo" className="bg-paper py-14 md:py-24">
      <Container>
        <Reveal className="flex flex-col gap-6 border-y border-ink/12 py-10 md:flex-row md:items-end md:justify-between md:gap-12 md:py-12">
          <div className="flex flex-col gap-3">
            <h2 id="redes-titulo" className="font-display text-[1.375rem] leading-tight text-cafe md:text-[1.625rem]">
              {t.title}
            </h2>
            <Unveil className="self-start">
              <a
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line font-display text-title tracking-[-0.01em] text-maiz-deep"
              >
                {social.instagram.handle}
              </a>
            </Unveil>
          </div>
          <div className="flex flex-col md:items-end">
            <a
              href={social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 self-start rounded-full bg-maiz pl-5 pr-6 text-[0.9375rem] font-medium whitespace-nowrap text-crema transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maiz md:self-end [@media(hover:hover)]:hover:bg-cafe"
            >
              <InstagramIcon className="size-[1.125rem]" />
              {t.cta}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
