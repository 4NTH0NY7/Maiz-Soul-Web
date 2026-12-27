import type { Metadata, Viewport } from "next";
import { Gloock, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import { brand } from "@/data/brand";
import { social } from "@/data/social";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { hasLocale, htmlLang, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import "../globals.css";

/* Gloock sustituye a Aventi Bold (serif de alto contraste) y Jost a Kiona Regular.
   Si hay licencia de las originales, cámbialas por next/font/local. */
const display = Gloock({ variable: "--font-gloock", weight: "400", subsets: ["latin"], display: "swap" });
const sans = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { languages: { "es-US": "/es/", "en-US": "/en/" } },
    openGraph: {
      title: brand.fullName,
      description: dict.meta.ogDescription,
      type: "website",
      locale: lang === "es" ? "es_US" : "en_US",
    },
  };
}

export const viewport: Viewport = { themeColor: "#f3eadb" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: brand.fullName,
  servesCuisine: "Venezuelan",
  telephone: "+1-615-202-5782",
  email: brand.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.address.street,
    addressLocality: brand.address.city,
    addressRegion: brand.address.region,
    postalCode: brand.address.postalCode,
    addressCountry: brand.address.country,
  },
  sameAs: [social.instagram.url],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={htmlLang[lang]} className={`${display.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important;filter:none!important}[data-draw]{stroke-dasharray:none!important;stroke-dashoffset:0!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
