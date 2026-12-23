import { brand } from "@/data/brand";
import { social } from "@/data/social";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";

export function Footer({ dict }: { dict: Dictionary }) {
  const link = "inline-flex min-h-11 items-center hover:text-arepa";
  return (
    <footer className="on-dark bg-cafe-deep pb-28 pt-14 text-crema/90 md:pb-14">
      <Container className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-5">
          <Logo className="text-crema" />
          <p className="font-display text-[1.375rem] leading-snug text-crema">{dict.footer.closing}</p>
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
          <p className="mt-4 text-[0.8125rem] text-crema/70">{dict.footer.credits}</p>
        </div>
      </Container>
    </footer>
  );
}
