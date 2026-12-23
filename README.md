# Maíz Soul by Tía Yaya · Web

Landing bilingüe (ES/EN) del restaurante venezolano Maíz Soul by Tía Yaya, en Smyrna, Tennessee.

Next.js 16 (App Router) · Tailwind CSS 4 · Motion · vanilla-tilt · Spline (opcional).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000 → redirige a /es o /en según el navegador
npm run build    # build de producción
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Contacto, dirección, horario, escena Spline | `src/data/brand.ts` |
| Menú, precios, destacados, promoción de los jueves, bebidas de temporada | `src/data/menu.ts` |
| Instagram | `src/data/social.ts` |
| Textos de la página en español e inglés | `src/i18n/dictionary.ts` |
| Colores, tipografías y curvas de animación | `src/app/globals.css` |

## Pendientes de confirmar

- Horario (se muestra "Por confirmar").
- Precios marcados `confirmed: false` en `src/data/menu.ts` (en desarrollo se ven con un punto naranja).
- Logo oficial en SVG, tipografías Aventi/Kiona con licencia y fotos de los platos.
- URL de la escena de Spline (`spline.sceneUrl`); sin ella se muestra la ilustración del hero.

## Estructura

```
src/
  app/[lang]/        layout y página por idioma (es, en)
  proxy.ts           "/" → /es o /en según Accept-Language
  components/
    layout/          Header, Footer, MobileActionBar, Container
    hero/            Hero, SplineHero, HeroTabletop
    menu/            MenuTabs, MenuGroupList, FeaturedCard
    sections/        Alma (momento central), Featured, MenuSection, ...
    motion/          Reveal, TiltCard, MotionProvider
    ui/              Button, Logo, CornMark, CornCharacter, DishArt, Price
  data/              brand, menu, social
  i18n/              config y diccionario
```

Identidad de marca por OnBoard Marketing Solutions.
