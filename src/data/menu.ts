/**
 * Menú de Maíz Soul by Tía Yaya, en español e inglés.
 * Fuente: menú impreso tabloide (11×17) que aparece en el caso de éxito.
 *
 * `confirmed: true`  → precio legible en el PDF.
 * `confirmed: false` → precio leído de texto pequeño o ausente: verificar con el restaurante.
 * `name` es el nombre del menú impreso (inglés); `nameEs` lo sustituye en español cuando hace falta.
 */

import type { L, Locale } from "@/i18n/config";

type VariantSource = { label: L; price: number };

type ItemSource = {
  id: string;
  name: string;
  nameEs?: string;
  description?: L;
  /** Descripción corta para tarjetas destacadas (≤ 60 caracteres). */
  short?: L;
  price?: number;
  variants?: VariantSource[];
  note?: L;
  confirmed: boolean;
  seasonal?: boolean;
  image?: string;
};

type GroupSource = { id: string; title: L; note?: L; items: ItemSource[] };
type CategorySource = { id: string; label: L; intro?: L; groups: GroupSource[] };

const same = (text: string): L => ({ es: text, en: text });

const source: CategorySource[] = [
  {
    id: "desayunos",
    label: { es: "Desayunos", en: "Breakfast" },
    intro: { es: "Arepas, croissants y tostadas de masa madre.", en: "Arepas, croissants and sourdough toasts." },
    groups: [
      {
        id: "breakfast",
        title: { es: "Desayunos", en: "Breakfast" },
        items: [
          {
            id: "desayuno-criollo",
            name: "Desayuno Criollo",
            description: {
              es: "Arepa, carne mechada, caraotas negras y aguacate en rebanadas.",
              en: "Arepa, shredded beef, black beans and sliced avocado.",
            },
            short: { es: "Arepa, carne mechada, caraotas y aguacate.", en: "Arepa, shredded beef, black beans, avocado." },
            price: 15,
            confirmed: false,
          },
          {
            id: "queen-tostada",
            name: "Queen Tostada",
            description: {
              es: "Reina pepiada (pollo desmechado, aguacate y mayonesa) sobre pan de masa madre.",
              en: "Reina pepiada mix (shredded chicken, avocado and mayo) on sourdough toast.",
            },
            price: 14,
            confirmed: false,
          },
          {
            id: "bec-arepa",
            name: "Bacon, Egg & Cheese Arepa",
            description: { es: "Tocineta, huevos revueltos y queso americano.", en: "Bacon, scrambled eggs and American cheese." },
            price: 10,
            confirmed: false,
          },
          {
            id: "avocado-toast",
            name: "Avocado Toast",
            description: {
              es: "Aguacate machacado en casa, rúgula, mozzarella y balsámico, con prosciutto o huevo frito.",
              en: "Homemade avocado mash, arugula, mozzarella and balsamic, with prosciutto or a fried egg.",
            },
            variants: [
              { label: same("Prosciutto"), price: 14 },
              { label: { es: "Huevo", en: "Egg" }, price: 13 },
            ],
            confirmed: false,
          },
          {
            id: "avocado-mozzarella",
            name: "Avocado Mozzarella",
            description: {
              es: "Aguacate machacado en casa, rúgula, tomate, mozzarella y balsámico sobre masa madre.",
              en: "Homemade avocado mash, arugula, tomato, mozzarella and balsamic on sourdough toast.",
            },
            price: 12,
            confirmed: false,
          },
          {
            id: "egg-festival",
            name: "Egg Festival",
            description: {
              es: "Huevos revueltos con tomate y cebolla, con dos tostadas de masa madre o dos arepas.",
              en: "Scrambled eggs cooked with tomato and onion, with two sourdough toasts or two arepas.",
            },
            price: 13,
            confirmed: false,
          },
          {
            id: "bec-croissant",
            name: "Bacon, Egg & Cheese Croissant",
            description: { es: "Tocineta, huevos revueltos y queso americano.", en: "Bacon, scrambled eggs and American cheese." },
            price: 10,
            confirmed: false,
          },
          {
            id: "ham-cheese-croissant",
            name: "Ham & Cheese Croissant",
            description: { es: "Jamón y queso americano.", en: "Ham and American cheese." },
            price: 8,
            confirmed: false,
          },
          {
            id: "chicken-caprese",
            name: "Chicken Caprese Sandwich",
            description: {
              es: "Pollo frito, tomate, pesto, mozzarella fresca y spring mix en croissant tostado.",
              en: "Fried chicken, diced tomato, pesto, fresh mozzarella and spring mix on a toasted croissant.",
            },
            price: 13,
            confirmed: false,
          },
        ],
      },
    ],
  },
  {
    id: "entradas",
    label: same("Soul Starters"),
    intro: { es: "Para abrir la mesa y compartir.", en: "To share at the table." },
    groups: [
      {
        id: "starters",
        title: same("Soul Starters"),
        items: [
          {
            id: "corn-ribs",
            name: "Corn Ribs",
            description: {
              es: "Costillas de maíz fritas y sazonadas, con queso derretido y sour cream.",
              en: "Fried seasoned corn ribs with melted cheese and sour cream.",
            },
            short: { es: "Maíz frito y sazonado, queso y sour cream.", en: "Fried seasoned corn, cheese, sour cream." },
            price: 13,
            confirmed: true,
          },
          {
            id: "soul-desgranado",
            name: "Soul Desgranado",
            description: {
              es: "Maíz desgranado con queso derretido, sour cream, queso rallado y pimienta cayena.",
              en: "Corn with melted cheese, sour cream, grated cheese and cayenne pepper.",
            },
            short: { es: "Maíz, queso derretido y un toque de cayena.", en: "Corn, melted cheese and a touch of cayenne." },
            price: 9,
            confirmed: true,
          },
          {
            id: "pork-belly",
            name: "Pork Belly",
            description: { es: "Servido con gajos de limón.", en: "Served with lime wedges." },
            price: 12,
            confirmed: true,
          },
          {
            id: "wings",
            name: "Wings (10)",
            description: { es: "Buffalo, Ranch o BBQ.", en: "Buffalo, Ranch or BBQ." },
            price: 15,
            note: { es: "Jueves: la segunda orden a mitad de precio", en: "Thursdays: second order half off" },
            confirmed: true,
          },
        ],
      },
    ],
  },
  {
    id: "clasicos",
    label: { es: "Clásicos y pasapalos", en: "Venezuelan classics" },
    intro: {
      es: "Empanadas de maíz, pasteles de trigo, tequeños: los pasapalos que se comen con la mano.",
      en: "Corn-dough empanadas, wheat pastelitos and tequeños: Venezuelan finger food.",
    },
    groups: [
      {
        id: "arepas",
        title: same("Arepas"),
        items: [
          {
            id: "arepa-rellena",
            name: "Arepas",
            description: { es: "Pregunta por los rellenos del día.", en: "Ask about today's fillings." },
            confirmed: false,
          },
        ],
      },
      {
        id: "empanadas",
        title: same("Empanadas"),
        note: { es: "Hechas con masa de maíz.", en: "Made with corn dough." },
        items: [
          { id: "emp-papa-queso", name: "Mashed Potato + Cheese", nameEs: "Papa con queso", price: 5, confirmed: false },
          { id: "emp-carne", name: "Shredded Beef", nameEs: "Carne mechada", price: 5, confirmed: false },
          { id: "emp-pollo", name: "Shredded Chicken", nameEs: "Pollo mechado", price: 5, confirmed: false },
          { id: "emp-glazed", name: "Dark Glazed Beef", price: 5, confirmed: false },
          {
            id: "emp-pabellon",
            name: "Pabellón",
            description: {
              es: "Carne mechada, plátano frito, caraotas negras y queso.",
              en: "Shredded beef, fried plantain, black beans and cheese.",
            },
            price: 6,
            confirmed: false,
          },
        ],
      },
      {
        id: "pasteles",
        title: { es: "Pasteles", en: "Pastelitos" },
        note: { es: "Hechos con masa de trigo.", en: "Made with wheat dough." },
        items: [
          {
            id: "pasteles",
            name: "Pastelitos",
            nameEs: "Pasteles",
            description: {
              es: "Queso, pizza, carne molida o papa con queso.",
              en: "Cheese, pizza, ground beef, or mashed potato + cheese.",
            },
            price: 4,
            confirmed: false,
          },
          {
            id: "mandocas",
            name: "Mandocas",
            description: {
              es: "Aros dulces de harina de maíz con queso. Agrega sour cream y queso por $1.70.",
              en: "Sweet cornmeal and cheese rings. Add sour cream & cheese for $1.70.",
            },
            price: 3,
            confirmed: false,
          },
        ],
      },
      {
        id: "tequenos",
        title: same("Tequeños"),
        items: [
          {
            id: "tequenos",
            name: "Tequeños (6)",
            description: {
              es: "Palitos de masa rellenos de queso blanco, fritos.",
              en: "Fried dough sticks filled with white cheese.",
            },
            short: { es: "Palitos de masa rellenos de queso blanco.", en: "Fried dough sticks filled with white cheese." },
            price: 11,
            confirmed: false,
          },
          {
            id: "tequeyoyos",
            name: "Tequeyoyos",
            description: {
              es: "Plátano maduro, jamón y queso envueltos en masa y fritos.",
              en: "Ripe plantain, ham and cheese wrapped in pastry dough and deep fried.",
            },
            price: 7,
            confirmed: false,
          },
          {
            id: "stuffed-tequeyoyos",
            name: "Stuffed Tequeyoyos",
            description: {
              es: "Tequeyoyo relleno de la proteína que elijas, con repollo, mayo de ajo y cilantro, ketchup y parmesano.",
              en: "A tequeyoyo stuffed with your choice of protein, topped with cabbage, garlic-cilantro mayo, ketchup and Parmesan.",
            },
            price: 9,
            confirmed: false,
          },
        ],
      },
      {
        id: "temporada",
        title: { es: "De temporada", en: "Seasonal" },
        items: [
          {
            id: "hallacas",
            name: "Hallacas",
            description: {
              es: "La hallaca de diciembre, por temporada.",
              en: "The Venezuelan Christmas hallaca, in season.",
            },
            seasonal: true,
            note: { es: "Pregunta disponibilidad", en: "Ask about availability" },
            confirmed: false,
          },
        ],
      },
    ],
  },
  {
    id: "almuerzo",
    label: { es: "Almuerzo", en: "Lunch" },
    intro: { es: "Pregunta en caja por el especial del día.", en: "Ask at the counter about today's lunch special." },
    groups: [
      {
        id: "lunch",
        title: { es: "Almuerzo", en: "Lunch" },
        items: [
          {
            id: "meat-and-two",
            name: "Meat & Two",
            description: {
              es: "Una proteína y dos acompañantes, con bebida de fuente. Chuleta ahumada, bistec o pollo a la plancha.",
              en: "One protein and two sides, with a fountain drink. Smoked pork chop, grilled steak or grilled chicken.",
            },
            price: 15.99,
            confirmed: true,
          },
          {
            id: "taco-trio",
            name: "Taco Trío",
            description: {
              es: "Tres tortillas de harina con proteína, guacamole, cebolla, maíz y parmesano.",
              en: "Three flour tortillas with protein, guacamole, onion, corn and Parmesan.",
            },
            variants: [
              { label: { es: "Pollo", en: "Grilled chicken" }, price: 12 },
              { label: { es: "Bistec", en: "Steak" }, price: 15 },
            ],
            confirmed: false,
          },
          {
            id: "avocado-relleno",
            name: "Avocado Relleno",
            description: {
              es: "Medio aguacate relleno con la proteína que elijas, plátano maduro, chips de plátano, spring mix, parmesano y cebolla encurtida.",
              en: "Half an avocado filled with your choice of protein, sweet plantain, plantain chips, spring mix, Parmesan and pickled onion.",
            },
            variants: [
              { label: { es: "Pollo", en: "Chicken" }, price: 15 },
              { label: { es: "Bistec", en: "Steak" }, price: 23 },
            ],
            confirmed: false,
          },
          {
            id: "salads",
            name: "Salads",
            nameEs: "Ensaladas",
            description: {
              es: "Spring mix, burrata, tomate, cebolla morada, parmesano, balsámico y aderezo griego.",
              en: "Spring mix, burrata, tomato, red onion, Parmesan, balsamic and Greek dressing.",
            },
            variants: [
              { label: { es: "Pollo", en: "Chicken" }, price: 15 },
              { label: { es: "Salmón", en: "Salmon" }, price: 18 },
            ],
            confirmed: false,
          },
        ],
      },
      {
        id: "sides",
        title: { es: "Acompañantes", en: "Sides" },
        items: [
          { id: "side-platano", name: "Fried Plantain", nameEs: "Plátano frito", price: 3, confirmed: false },
          { id: "side-caraotas", name: "Black Beans", nameEs: "Caraotas negras", price: 3, confirmed: false },
          { id: "side-arroz", name: "Rice", nameEs: "Arroz", price: 3, confirmed: false },
          { id: "side-ensalada", name: "Salad", nameEs: "Ensalada", price: 3, confirmed: false },
          { id: "side-papas", name: "French Fries", nameEs: "Papas fritas", price: 4.2, confirmed: false },
        ],
      },
      {
        id: "extras",
        title: same("Extras"),
        items: [
          { id: "ex-aguacate", name: "Avocado", nameEs: "Aguacate", price: 1.5, confirmed: false },
          { id: "ex-queso-frito", name: "Fried Cheese (4)", nameEs: "Queso frito (4)", price: 4.2, confirmed: false },
          {
            id: "ex-queso-blanco",
            name: "Soft White Cheese",
            nameEs: "Queso blanco suave",
            variants: [
              { label: { es: "Rebanada", en: "Whole slice" }, price: 8 },
              { label: { es: "Media", en: "Half slice" }, price: 4.5 },
            ],
            confirmed: false,
          },
          { id: "ex-sour-cream", name: "Sour Cream & Cheese", nameEs: "Sour cream y queso", price: 1.7, confirmed: false },
        ],
      },
    ],
  },
  {
    id: "pancakes",
    label: same("Pancakes"),
    intro: { es: "Tres pancakes por orden.", en: "Three pancakes per order." },
    groups: [
      {
        id: "pancakes",
        title: same("Pancakes"),
        items: [
          { id: "pk-plain", name: "Plain", nameEs: "Clásicos", price: 8, confirmed: false },
          { id: "pk-churro", name: "Churro", price: 15, confirmed: false },
          { id: "pk-guava", name: "Guava + Cheese", nameEs: "Guayaba y queso", price: 15, confirmed: false },
          { id: "pk-nutella", name: "Nutella", price: 16, confirmed: false },
          { id: "pk-pistacho", name: "Pistacho", price: 17, confirmed: false },
        ],
      },
    ],
  },
];

/* ---------- Tipos ya traducidos (los que usan los componentes) ---------- */

export type Variant = { label: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  short?: string;
  price?: number;
  variants?: Variant[];
  note?: string;
  confirmed: boolean;
  seasonal?: boolean;
  image?: string;
  /** Categoría a la que pertenece (para enlazar desde destacados). */
  categoryId: string;
};

export type MenuGroup = { id: string; title: string; note?: string; items: MenuItem[] };
export type MenuCategory = { id: string; label: string; intro?: string; groups: MenuGroup[] };

const pick = (text: L | undefined, lang: Locale) => (text ? text[lang] : undefined);

export function getMenu(lang: Locale): MenuCategory[] {
  return source.map((c) => ({
    id: c.id,
    label: c.label[lang],
    intro: pick(c.intro, lang),
    groups: c.groups.map((g) => ({
      id: g.id,
      title: g.title[lang],
      note: pick(g.note, lang),
      items: g.items.map((i) => ({
        id: i.id,
        name: lang === "es" && i.nameEs ? i.nameEs : i.name,
        description: pick(i.description, lang),
        short: pick(i.short, lang),
        price: i.price,
        variants: i.variants?.map((v) => ({ label: v.label[lang], price: v.price })),
        note: pick(i.note, lang),
        confirmed: i.confirmed,
        seasonal: i.seasonal,
        image: i.image,
        categoryId: c.id,
      })),
    })),
  }));
}

export function getItem(lang: Locale, id: string): MenuItem | undefined {
  for (const c of getMenu(lang)) for (const g of c.groups) for (const i of g.items) if (i.id === id) return i;
  return undefined;
}

/**
 * Fotos reales de platos, recortadas del menú impreso (caso de éxito OnBoard).
 * Originales de ~260 px, ampliados x2 con enfoque: sustituir por fotografía de producto cuando exista.
 */
export const dishPhotos = {
  "corn-ribs": { src: "/images/platos/corn-ribs.webp", width: 536, height: 376 },
  tequenos: { src: "/images/platos/tequenos.webp", width: 538, height: 278 },
  empanadas: { src: "/images/platos/empanadas.webp", width: 344, height: 228 },
  pastelitos: { src: "/images/platos/pastelitos.webp", width: 380, height: 204 },
  "bec-croissant": { src: "/images/platos/bec-croissant.webp", width: 350, height: 162 },
  "pk-pistacho": { src: "/images/platos/pancakes-pistacho.webp", width: 478, height: 280 },
} as const;

export type DishPhotoId = keyof typeof dishPhotos;

/** Platos para "Para conocer la casa": todos con foto real. `label` sustituye al nombre corto del menú. */
export const featured: { id: DishPhotoId; label?: L }[] = [
  { id: "corn-ribs" },
  { id: "tequenos" },
  { id: "bec-croissant" },
  { id: "pk-pistacho", label: { es: "Pancakes de pistacho", en: "Pistachio pancakes" } },
];

/** Ilustraciones de línea disponibles (respaldo cuando un plato no tiene foto). */
export type DishArtKind = "corn-ribs" | "tequenos" | "arepa-plate" | "desgranado";

/** Conteos reales de la carta, para las cifras de la portada. */
export function menuStats(lang: Locale) {
  const menu = getMenu(lang);
  const dishes = menu
    .flatMap((c) => c.groups)
    .filter((g) => g.id !== "sides" && g.id !== "extras")
    .reduce((n, g) => n + g.items.length, 0);
  return { dishes, categories: menu.length, drinks: getDrinks(lang).length };
}

/* ---------- Promoción y bebidas de temporada ---------- */

/** "BOGO 50% off Thursdays" del menú impreso. PENDIENTE: confirmar vigencia; con `active: false` se oculta. */
/** La promoción de los jueves vive como nota del plato (Wings) en el menú. */
export const wingsPromo = { active: true, itemId: "wings" };

/** Temporada actual del menú de café. Actualizar al cambiar de temporada. */
export const season = {
  label: { es: "temporada navideña", en: "the holiday season" } as L,
};

type DrinkSource = {
  id: string;
  name: string;
  description: L;
  price?: number;
  confirmed: boolean;
  image?: { src: string; alt: L };
};

/**
 * Bebidas de temporada. Los nombres vienen de las publicaciones navideñas de Instagram
 * que muestra el caso de éxito; confirmar con el menú de café.
 */
const drinks: DrinkSource[] = [
  {
    id: "feeling-festive",
    name: "Feeling Festive",
    description: {
      es: "Latte con crema batida y borde de chocolate con chispas navideñas.",
      en: "Latte with whipped cream and a chocolate rim covered in holiday sprinkles.",
    },
    confirmed: false,
    image: {
      src: "/images/bebida-festiva.webp",
      alt: {
        es: "Bebida festiva con crema batida y borde de chocolate cubierto de chispas rojas, verdes y blancas",
        en: "Festive drink topped with whipped cream and a chocolate rim covered in red, green and white sprinkles",
      },
    },
  },
  {
    id: "holiday-bliss",
    name: "Holiday Bliss",
    description: {
      es: "Chocolate caliente en jarra con crema batida y salsa de chocolate.",
      en: "Hot chocolate in a mug with whipped cream and chocolate sauce.",
    },
    confirmed: false,
  },
  {
    id: "chicha",
    name: "Chicha",
    description: { es: "La bebida venezolana de arroz, fría y cremosa.", en: "Venezuela's cold, creamy rice drink." },
    confirmed: false,
  },
];

export type Drink = {
  id: string;
  name: string;
  description: string;
  price?: number;
  confirmed: boolean;
  image?: { src: string; alt: string };
};

export function getDrinks(lang: Locale): Drink[] {
  return drinks.map((d) => ({
    id: d.id,
    name: d.name,
    description: d.description[lang],
    price: d.price,
    confirmed: d.confirmed,
    image: d.image ? { src: d.image.src, alt: d.image.alt[lang] } : undefined,
  }));
}
