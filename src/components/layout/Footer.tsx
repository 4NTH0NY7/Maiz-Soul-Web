import { brand } from "@/data/brand";
import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "./Container";
import { CornMark } from "@/components/ui/CornMark";

/** Cierre: la frase de la casa, los datos y la firma a todo el ancho. */
export function Footer({ dict }: { dict: Dictionary }) {
  const link = "link-line inline-flex min-h-11 items-center";
  return (
    <footer className="overflow-hidden border-t border-ink/10 bg-paper pb-28 pt-24 text-ink md:pb-12 md:pt-32">
      <Container className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-6">
          <CornMark className="h-14 w-auto self-start text-maiz" strokeWidth={4} />
          <p className="max-w-[22ch] font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight">
            {dict.footer.closing}
          </p>
        </div>
        <div className="flex flex-col text-[0.9375rem] md:items-end md:text-right">
          <a href={brand.maps.url} target="_blank" rel="noopener noreferrer" className={link}>
            {brand.address.oneLine}
          </a>
          <a href={brand.contact.phoneHref} className={link}>
            {brand.contact.phone}
          </a>
          <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" className={link}>
            {social.instagram.handle}
          </a>
        </div>
      </Container>

      <Container className="mt-20 md:mt-28">
        <p
          aria-hidden
          className="select-none whitespace-nowrap border-t border-ink/12 pt-6 font-display text-[min(12vw,10.5rem)] leading-[0.9] tracking-[-0.03em] text-cafe"
        >
          Maíz Soul
        </p>
        <div className="mt-6 flex flex-col gap-2 text-[0.8125rem] text-ink-soft sm:flex-row sm:justify-between">
          <span>{brand.fullName}</span>
          <span>{dict.footer.credits}</span>
        </div>
      </Container>
    </footer>
  );
}
