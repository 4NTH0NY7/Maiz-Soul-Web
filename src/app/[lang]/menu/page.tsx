import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { MenuSection } from "@/components/sections/MenuSection";

export async function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).menu;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { languages: { "es-US": "/es/menu/", "en-US": "/en/menu/" } },
  };
}

/** La carta completa en su propia página, fuera de la landing. */
export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header lang={lang} dict={dict} page="menu" />
      <main>
        <MenuSection lang={lang} dict={dict} />
      </main>
      <Footer dict={dict} />
      <MobileActionBar lang={lang} dict={dict} />
    </>
  );
}
