import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Hero } from "@/components/hero/Hero";
import { Alma } from "@/components/sections/Alma";
import { Featured } from "@/components/sections/Featured";
import { MenuTeaser } from "@/components/sections/MenuTeaser";
import { SeasonalDrinks } from "@/components/sections/SeasonalDrinks";
import { About } from "@/components/sections/About";
import { Social } from "@/components/sections/Social";
import { Visit } from "@/components/sections/Visit";
import { FallingKernels } from "@/components/motion/FallingKernels";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header lang={lang} dict={dict} />
      {/* Contenedor de la página y del pie: los granos caen por todo él, unos por delante y otros por detrás */}
      <div className="relative isolate overflow-x-clip">
        <FallingKernels />
        <main>
          <Hero lang={lang} dict={dict} />
          <Alma lang={lang} dict={dict} />
          <Featured lang={lang} dict={dict} />
          <MenuTeaser lang={lang} dict={dict} />
          <SeasonalDrinks lang={lang} dict={dict} />
          <About dict={dict} />
          <Social dict={dict} />
          <Visit lang={lang} dict={dict} />
        </main>
        <Footer dict={dict} />
      </div>
      <MobileActionBar lang={lang} dict={dict} />
    </>
  );
}
