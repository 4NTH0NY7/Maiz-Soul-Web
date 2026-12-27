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
import { KernelPass } from "@/components/motion/Scroll";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header lang={lang} dict={dict} />
      <main className="overflow-x-clip">
        <Hero lang={lang} dict={dict} />
        <Alma lang={lang} dict={dict} />
        <Featured lang={lang} dict={dict} />
        <KernelPass side="right" size={30} />
        <MenuTeaser lang={lang} dict={dict} />
        <SeasonalDrinks lang={lang} dict={dict} />
        <KernelPass side="left" size={26} />
        <About dict={dict} />
        <Social dict={dict} />
        <Visit lang={lang} dict={dict} />
      </main>
      <Footer dict={dict} />
      <MobileActionBar lang={lang} dict={dict} />
    </>
  );
}
