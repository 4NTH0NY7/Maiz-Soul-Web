import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Hero } from "@/components/hero/Hero";
import { Alma } from "@/components/sections/Alma";
import { Featured } from "@/components/sections/Featured";
import { MenuSection } from "@/components/sections/MenuSection";
import { WingsThursday } from "@/components/sections/WingsThursday";
import { SeasonalDrinks } from "@/components/sections/SeasonalDrinks";
import { Social } from "@/components/sections/Social";
import { Visit } from "@/components/sections/Visit";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header lang={lang} dict={dict} />
      <main>
        <Hero dict={dict} />
        <Alma dict={dict} />
        <Featured lang={lang} dict={dict} />
        <MenuSection lang={lang} dict={dict} />
        <WingsThursday lang={lang} dict={dict} />
        <SeasonalDrinks lang={lang} dict={dict} />
        <Social dict={dict} />
        <Visit lang={lang} dict={dict} />
      </main>
      <Footer dict={dict} />
      <MobileActionBar dict={dict} />
    </>
  );
}
