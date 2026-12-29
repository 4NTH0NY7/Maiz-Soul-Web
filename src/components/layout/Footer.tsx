import { brand } from "@/data/brand";
import type { Dictionary } from "@/i18n/dictionary";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { Rise } from "@/components/motion/Scroll";
import { cacheLife } from "next/cache";

/** Año en curso para el copyright: se calcula en el servidor y se renueva una vez al día. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Cierre: la frase de la casa y la firma a todo el ancho. Los datos de contacto quedan en "Visítanos", justo arriba. */
export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="overflow-hidden border-t border-ink/10 pb-28 pt-16 text-ink md:pb-12 md:pt-24">
      <Container className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-6">
          <p className="max-w-[22ch] font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-tight">
            {dict.footer.closing}
          </p>
        </div>
      </Container>

      <Container className="mt-12 md:mt-16">
        <div className="border-t border-ink/12 pt-8 md:pt-10">
          <Rise>
            <Logo className="w-full text-cafe" />
          </Rise>
        </div>
        <div className="mt-6 flex flex-col gap-2 text-[0.8125rem] text-ink-soft sm:flex-row sm:justify-between">
          <span>
            © <CopyrightYear /> {brand.fullName}. {dict.footer.rights}
          </span>
          <span>{dict.footer.credits}</span>
        </div>
      </Container>
    </footer>
  );
}
