/**
 * Menú de Maíz Soul by Tía Yaya, en español e inglés.
 * Fuente: menú impreso de dos caras y menús de café y bebidas (MC01, MC02) enviados por el cliente en diciembre de 2026.
 *
 * `name` es el nombre del menú impreso; `nameEs` lo sustituye en español cuando hace falta.
 * `favorite` y `glutenFree` siguen los iconos de maíz (favorito) y espiga (sin gluten) del menú impreso.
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
  favorite?: boolean;
  glutenFree?: boolean;
  image?: string;
};

/** `addon`: agregados y acompañantes; `drink`: bebidas. Ninguno cuenta como plato en las cifras. */
type GroupKind = "addon" | "drink";
type GroupSource = { id: string; title: L; note?: L; kind?: GroupKind; items: ItemSource[] };
type CategorySource = { id: string; label: L; intro?: L; groups: GroupSource[] };

const same = (text: string): L => ({ es: text, en: text });

/** Atajo para platos con nombre y precio, sin variantes. */
function dish(
  id: string,
  name: string,
  price: number | undefined,
  description?: L,
  extra: Partial<ItemSource> = {},
): ItemSource {
  return { id, name, price, description, confirmed: true, ...extra };
}
const opt = (es: string, en: string, price: number): VariantSource => ({ label: { es, en }, price });

const source: CategorySource[] = [
  {
    id: "desayunos",
    label: { es: "Desayunos", en: "Breakfast" },
    intro: { es: "Arepas, croissants, tostadas de masa madre y pancakes hechos en casa.", en: "Arepas, croissants, sourdough toasts and homemade pancakes." },
    groups: [
      {
        id: "breakfast",
        title: { es: "Desayunos", en: "Breakfast" },
        items: [
          dish("avocado-mozzarella", "Avocado Mozzarella", undefined, {
            es: "Aguacate machacado en casa, rúgula, tomate, mozzarella y balsámico, sobre dos tostadas de masa madre.",
            en: "Homemade avocado mash, arugula, tomato, mozzarella and balsamic on two sourdough toasts.",
          }, {
            variants: [opt("Sola", "Plain", 13), opt("Con huevo", "With egg", 15), opt("Con prosciutto", "With prosciutto", 17)],
            favorite: true,
          }),
          dish("ham-egg-croissant", "Ham, Egg & Cheese Croissant", 10, {
            es: "Jamón, dos huevos frescos y queso americano.",
            en: "Ham, two fresh-cracked eggs and American cheese.",
          }),
          dish("bec-croissant", "Bacon, Egg & Cheese Croissant", 10, {
            es: "Tocineta, dos huevos revueltos y queso americano.",
            en: "Bacon, two scrambled eggs and American cheese.",
          }, { short: { es: "Tocineta, huevos revueltos y queso americano.", en: "Bacon, scrambled eggs and American cheese." } }),
          dish("bec-arepa", "Bacon, Egg & Cheese Arepa", 11, {
            es: "Tocineta, dos huevos frescos y queso americano, en arepa.",
            en: "Bacon, two fresh-cracked eggs and American cheese in an arepa.",
          }, { glutenFree: true }),
          dish("queen-tostada", "Queen Tostada", 15, {
            es: "Reina pepiada (pollo desmechado, aguacate y mayonesa) sobre dos tostadas de masa madre.",
            en: "Reina pepiada mix (shredded chicken, avocado and mayo) on two sourdough toasts.",
          }),
          dish("egg-festival", "Egg Festival", 15, {
            es: "Dos huevos revueltos con tomate y cebolla, con dos tostadas de masa madre o dos arepas.",
            en: "Two scrambled eggs cooked with tomato and onion, with two sourdough toasts or two arepas.",
          }),
          dish("desayuno-criollo", "Desayuno Criollo", 16, {
            es: "Una arepa, carne mechada, caraotas negras y aguacate en rebanadas.",
            en: "One arepa, shredded beef, black beans and sliced avocado.",
          }),
        ],
      },
      {
        id: "pancakes",
        title: { es: "Pancakes hechos en casa", en: "Homemade pancakes" },
        note: { es: "Tres por orden, hechos al momento.", en: "Three per order, made from scratch and cooked to order." },
        items: [
          dish("pk-plain", "Plain", 8.75, undefined, { nameEs: "Clásicos" }),
          dish("pk-guava", "Guayaba y Queso", 15.75, undefined),
          dish("pk-nutella", "Nutella", 16.75),
          dish("pk-pistacho", "Pistacho", 17.75, undefined),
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
          dish("corn-ribs", "Corn Ribs", 13.75, {
            es: "Costillas de maíz fritas y sazonadas, con chile en polvo, queso derretido y sour cream.",
            en: "Fried seasoned corn ribs with chili powder, melted cheese and sour cream.",
          }, {
            short: { es: "Maíz frito y sazonado, queso y sour cream.", en: "Fried seasoned corn, cheese, sour cream." },
            favorite: true,
            glutenFree: true,
          }),
          dish("soul-desgranado", "Soul Desgranado", 10, {
            es: "Maíz desgranado con queso derretido, sour cream, queso rallado y pimienta cayena.",
            en: "Corn, melted cheese, sour cream, grated cheese and cayenne pepper.",
          }, { glutenFree: true }),
          dish("salchipapa", "Salchipapa", 11.75, {
            es: "Salchicha en rodajas sobre papas fritas, con ketchup, mayo de ajo y cilantro, queso derretido y parmesano.",
            en: "Sliced wiener on a bed of French fries, topped with ketchup, garlic-cilantro mayo, melted cheese and grated Parmesan.",
          }),
          dish("nachos", "Nachos", 14, {
            es: "Tomate, cebolla, jalapeños, sour cream, parmesano y queso derretido. Agrega bistec o pollo a la plancha por $4.",
            en: "Tomato, onions, jalapeños, sour cream, Parmesan and melted cheese. Add steak or grilled chicken for $4.",
          }),
          dish("pork-belly", "Pork Belly", 15, { es: "Servido con gajos de limón.", en: "Served with lime wedges." }),
          dish("wings", "Wings (10)", 16, { es: "Buffalo, Ranch o BBQ.", en: "Buffalo, Ranch or BBQ." }, {
            nameEs: "Alitas (10)",
            note: { es: "Jueves: compra una y la segunda a mitad de precio", en: "Thursdays: buy one, get one 50% off" },
          }),
        ],
      },
    ],
  },
  {
    id: "arepas",
    label: same("Arepas"),
    intro: {
      es: "Asadas o fritas. Cambia la arepa por una de plátano o de yuca por $2.",
      en: "Grilled or fried. Swap for a plantain or cassava arepa for $2.",
    },
    groups: [
      {
        id: "arepas-asadas",
        title: { es: "Arepas asadas", en: "Grilled arepas" },
        note: { es: "Sin gluten.", en: "Gluten free." },
        items: [
          dish("arepa-pollo", "Shredded Chicken", 10.75, undefined, { nameEs: "Pollo mechado" }),
          dish("arepa-carne", "Shredded Beef", 10.75, undefined, { nameEs: "Carne mechada" }),
          dish("arepa-pernil", "Pulled Pork", 9.75, undefined, { nameEs: "Pernil" }),
          dish("arepa-bistec", "Grilled Steak", 11.75, undefined, { nameEs: "Bistec a la plancha" }),
          dish("arepa-glazed", "Dark Glazed Beef", 11.75, undefined, { nameEs: "Carne glaseada" }),
          dish("arepa-reina", "Reina Pepiada", 12.75, {
            es: "Pollo, aguacate y mayonesa.",
            en: "Chicken, avocado and mayo mix.",
          }, { favorite: true, short: { es: "Pollo, aguacate y mayonesa en arepa asada.", en: "Chicken, avocado and mayo in a grilled arepa." } }),
          dish("arepa-egg-festival", "Egg Festival", 10.75, {
            es: "Huevos revueltos con tomate y cebolla.",
            en: "Scrambled eggs with tomato and onion.",
          }),
          dish("arepa-salchicha", "Salchicha + Salsa Rosada", 9.75, undefined),
          dish("arepa-diablito", "Diablito + Cheez Whiz", 10.75),
          dish("cowboy-arepas", "Cowboy Arepas", 15.75, {
            es: "Pollo o bistec, tomate y cebolla en cubos, chimichurri de la casa, parmesano y mayo de ajo y cilantro.",
            en: "Chicken or steak, diced tomato, diced onions, house chimichurri, Parmesan and garlic-cilantro mayo.",
          }, { favorite: true }),
        ],
      },
      {
        id: "arepas-extras",
        kind: "addon",
        title: { es: "Agrega a tu arepa", en: "Add your favorites" },
        items: [
          dish("add-gouda", "Gouda", 2.3),
          dish("add-mozzarella", "Mozzarella", 2.3),
          dish("add-cheez-whiz", "Cheez Whiz", 2.3),
          dish("add-diablito", "Diablito", 2.3),
          dish("add-tajada", "Fried Plantain Slice", 2.3, undefined, { nameEs: "Tajada de plátano" }),
          dish("add-queso-blanco", "Soft White Cheese", 4.3, undefined, { nameEs: "Queso blanco suave" }),
        ],
      },
      {
        id: "arepas-fritas",
        title: { es: "Arepas fritas", en: "Fried arepas" },
        note: { es: "Arepas de maíz amarillo fritas, dos por orden.", en: "Yellow corn fried arepas, two per order." },
        items: [
          dish("soul-corn-arepas", "Soul Corn Arepas", undefined, {
            es: "Con la proteína que elijas, repollo, mayo de ajo y cilantro, ketchup y queso rallado.",
            en: "Your choice of protein, cabbage, garlic-cilantro mayo, ketchup and grated cheese.",
          }, {
            variants: [
              opt("Carne, pollo o pernil", "Beef, chicken or pork", 17.75),
              opt("Carne glaseada", "Dark glazed beef", 18.75),
              opt("Cerdo y queso frito", "Pork and fried cheese", 19.75),
              opt("Pollo o bistec a la plancha", "Grilled chicken or steak", 19.75),
            ],
          }),
          dish("peruchos", "Peruchos", 19.8, {
            es: "Arepas rebozadas y fritas, rellenas de mortadela, repollo, queso rallado, ketchup, mayo de ajo y cilantro y la proteína que elijas (carne o pollo mechado, o pernil).",
            en: "Crispy battered fried arepas filled with mortadella, cabbage, grated cheese, ketchup, garlic-cilantro mayo and your choice of shredded beef, shredded chicken or pulled pork.",
          }),
          dish("arepa-bowl", "Arepa Bowl", undefined, {
            es: "Trozos de arepa frita con carne mechada, pollo mechado y pernil, repollo, huevo duro, mayo de ajo y cilantro, ketchup y queso rallado.",
            en: "Fried arepa pieces with shredded beef, shredded chicken and pulled pork, cabbage, sliced boiled egg, garlic-cilantro mayo, ketchup and grated cheese.",
          }, {
            variants: [opt("Clásico", "Classic", 22.8), opt("Pollo o bistec a la plancha", "Grilled chicken or steak", 24.8)],
            favorite: true,
          }),
        ],
      },
    ],
  },
  {
    id: "clasicos",
    label: { es: "Pasapalos", en: "Venezuelan classics" },
    intro: {
      es: "Empanadas de maíz, pasteles de trigo y tequeños: los pasapalos que se comen con la mano. Se venden por unidad.",
      en: "Corn-dough empanadas, wheat pastelitos and tequeños: Venezuelan finger food. Empanadas and pasteles are sold individually.",
    },
    groups: [
      {
        id: "empanadas",
        title: same("Empanadas"),
        note: { es: "Hechas con masa de maíz, sin gluten.", en: "Made with corn dough, gluten free." },
        items: [
          dish("emp-papa-queso", "Mashed Potato + Cheese", 5, undefined, { nameEs: "Papa con queso" }),
          dish("emp-carne", "Shredded Beef", 6, undefined, { nameEs: "Carne mechada" }),
          dish("emp-pollo", "Shredded Chicken", 6, undefined, { nameEs: "Pollo mechado" }),
          dish("emp-glazed", "Dark Glazed Beef", 6, undefined, { nameEs: "Carne glaseada" }),
          dish("emp-pabellon", "Pabellón", 7, {
            es: "Carne mechada, plátano frito, caraotas negras y queso.",
            en: "Shredded beef, fried plantain, black beans and cheese.",
          }, { favorite: true }),
        ],
      },
      {
        id: "pasteles",
        title: { es: "Pasteles", en: "Pastelitos" },
        note: { es: "Hechos con masa de trigo.", en: "Made with wheat dough." },
        items: [
          dish("pasteles", "Pastelitos", 4.75, {
            es: "Queso, pizza, carne molida o papa con queso.",
            en: "Cheese, pizza, ground beef, or mashed potato + cheese.",
          }, { nameEs: "Pasteles" }),
          dish("mandocas", "Mandocas", 4, {
            es: "Aro dulce de harina de maíz con queso. Agrega sour cream y queso por $1.80.",
            en: "Sweet cornmeal and cheese ring. Add sour cream & cheese for $1.80.",
          }, { glutenFree: true }),
        ],
      },
      {
        id: "tequenos",
        title: same("Tequeños"),
        items: [
          dish("tequenos", "Tequeños (6)", 11.68, {
            es: "Palitos de masa rellenos de queso blanco, fritos.",
            en: "Fried dough sticks filled with white cheese.",
          }, {
            short: { es: "Palitos de masa rellenos de queso blanco.", en: "Fried dough sticks filled with white cheese." },
            favorite: true,
          }),
          dish("tequeyoyos", "Tequeyoyos", 8.18, {
            es: "Tajada de plátano maduro, jamón, tocineta y queso blanco envueltos en masa y fritos.",
            en: "Ripe fried plantain slice, ham, bacon and white cheese, wrapped in pastry dough and deep fried.",
          }),
          dish("stuffed-tequeyoyos", "Stuffed Tequeyoyos", 9.68, {
            es: "Tequeyoyo relleno de pollo mechado, carne mechada o pernil, con repollo, mayo de ajo y cilantro, ketchup y parmesano.",
            en: "A tequeyoyo stuffed with shredded chicken, shredded beef or pulled pork, topped with cabbage, garlic-cilantro mayo, ketchup and Parmesan.",
          }, { nameEs: "Tequeyoyos rellenos" }),
        ],
      },
    ],
  },
  {
    id: "platos",
    label: same("Soul Plates"),
    intro: { es: "Platos fuertes, ensaladas y acompañantes.", en: "Main plates, salads and sides." },
    groups: [
      {
        id: "soul-plates",
        title: same("Soul Plates"),
        items: [
          dish("pabellon-tower", "Pabellón Tower", 20, {
            es: "El plato emblema de Venezuela, servido en torre al estilo Maíz Soul: arroz blanco, carne mechada, caraotas negras y plátano frito.",
            en: "Venezuela's iconic dish, stacked Maíz Soul style: white rice topped with shredded beef, savory black beans and sweet fried plantains.",
          }, { short: { es: "Arroz, carne mechada, caraotas y plátano frito.", en: "Rice, shredded beef, black beans and sweet plantain." } }),
          dish("meat-and-two", "Meat & Two", 17.99, {
            es: "Una proteína y dos acompañantes, con bebida de fuente (productos Coca-Cola). Chuleta ahumada, entraña a la plancha, pollo a la plancha o carne glaseada.",
            en: "Your choice of protein and two sides, with a fountain drink (Coca-Cola products). Smoked pork chop, grilled flank steak, grilled chicken or dark glazed beef.",
          }),
          dish("salmon-bowl", "Salmon Bowl", 20.75, {
            es: "Salmón a la plancha sobre arroz, con aguacate en rebanadas y pico de gallo de mango.",
            en: "Grilled salmon on a bed of rice, with sliced avocado and mango pico de gallo.",
          }),
          dish("avocado-relleno", "Avocado Relleno", undefined, {
            es: "Medio aguacate sobre spring mix con la proteína que elijas, plátano maduro frito, chips de plátano, cebolla encurtida, parmesano y salsa de guayaba especiada.",
            en: "Spring mix and half an avocado topped with your choice of protein, fried sweet plantain, crispy plantain chips, pickled onions, Parmesan and spiced guava sauce.",
          }, { variants: [opt("Pollo", "Chicken", 19.75), opt("Bistec", "Steak", 22.75)] }),
          dish("taco-trio", "Taco Trío", undefined, {
            es: "Tres tortillas de harina con proteína, repollo, tomate, mayo de ajo, cebolla encurtida, chimichurri, guacamole y parmesano. Agrega jalapeños por $1.",
            en: "Three flour tortillas with protein, cabbage, tomato, garlic mayo, pickled onion, chimichurri, fresh guacamole and Parmesan. Add jalapeños for $1.",
          }, { variants: [opt("Pollo a la plancha", "Grilled chicken", 14.8), opt("Bistec", "Steak", 17.8)] }),
        ],
      },
      {
        id: "salads",
        title: { es: "Ensaladas", en: "Salads" },
        items: [
          dish("soul-salad", "Soul Salad", 15.8, {
            es: "Pollo a la plancha sobre spring mix, cebolla morada, tomate, mango en cubos, parmesano y aderezo griego.",
            en: "Grilled chicken on a bed of spring mix, red onion, tomato, diced mango, Parmesan and Greek dressing.",
          }),
          dish("caesar-salad", "Caesar Salad", 16.8, {
            es: "Lechuga, crutones, parmesano rallado y aderezo César. Agrega pollo a la plancha por $2.",
            en: "Lettuce, croutons, grated Parmesan and Caesar dressing. Add grilled chicken for $2.",
          }, { nameEs: "Ensalada César" }),
        ],
      },
      {
        id: "sides",
        kind: "addon",
        title: { es: "Acompañantes", en: "Sides" },
        items: [
          dish("side-platano", "Fried Plantain", 4.65, undefined, { nameEs: "Plátano frito" }),
          dish("side-caraotas", "Black Beans", 4.65, undefined, { nameEs: "Caraotas negras" }),
          dish("side-arroz", "Rice", 4.65, undefined, { nameEs: "Arroz" }),
          dish("side-ensalada", "Salad", 5.15, undefined, { nameEs: "Ensalada" }),
          dish("side-papas", "French Fries", 5.15, undefined, { nameEs: "Papas fritas" }),
          dish("side-aguacate", "1/2 Avocado", 2.65, undefined, { nameEs: "1/2 aguacate" }),
          dish("side-huevo", "Egg", 2.15, undefined, { nameEs: "Huevo" }),
        ],
      },
      {
        id: "extras",
        kind: "addon",
        title: same("Extras"),
        items: [
          dish("ex-queso-frito", "Fried Cheese (4)", 5.65, undefined, { nameEs: "Queso frito (4)" }),
          dish("ex-queso-blanco", "Soft White Cheese", undefined, undefined, {
            nameEs: "Queso blanco suave",
            variants: [opt("Rebanada", "Whole slice", 8.65), opt("Media", "Half slice", 5.65)],
          }),
          dish("ex-sour-cream", "Sour Cream & Cheese (2 oz)", 2.45, undefined, { nameEs: "Sour cream y queso (2 oz)" }),
          dish("ex-reina", "Reina Pepiada", 4.65),
          dish("ex-jalapenos", "Jalapeños (2 oz)", 2.15),
        ],
      },
    ],
  },
  {
    id: "patacones-cachapas",
    label: { es: "Patacones y cachapas", en: "Patacones & cachapas" },
    intro: { es: "Plátano verde frito y maíz dulce, rellenos hasta el borde.", en: "Fried green plantain and sweet corn, filled to the edge." },
    groups: [
      {
        id: "patacones",
        title: same("Patacones"),
        note: { es: "Sin gluten.", en: "Gluten free." },
        items: [
          dish("patacon", "Patacón", undefined, {
            es: "Sándwich de plátano verde frito con la proteína que elijas, repollo, queso amarillo rallado, jamón, ketchup, mayo de ajo y cilantro y parmesano.",
            en: "Fried plantain sandwich with your choice of protein, cabbage, yellow shredded cheese, ham, ketchup, garlic-cilantro mayo and Parmesan.",
          }, {
            variants: [
              opt("Pollo, carne o pernil", "Chicken, beef or pork", 23.75),
              opt("Pollo a la plancha", "Grilled chicken", 25.75),
              opt("Bistec", "Grilled steak", 25.75),
            ],
          }),
        ],
      },
      {
        id: "cachapas",
        title: same("Cachapas"),
        items: [
          dish("cachapa-queso", "Cachapa + Queso", 19.75, {
            es: "Panqueca de maíz dulce rellena de queso blanco suave, con queso derretido, queso rallado y sour cream.",
            en: "Sweet corn pancake filled with soft white cheese, topped with melted cheese, grated cheese and sour cream.",
          }, {
            short: { es: "Maíz dulce, queso blanco y queso derretido.", en: "Sweet corn, soft white cheese, melted cheese." },
          }),
          dish("cachapa-carne", "Cachapa + Meat", undefined, {
            es: "La cachapa con queso, más la carne que elijas.",
            en: "The cheese cachapa, plus your choice of meat.",
          }, {
            nameEs: "Cachapa con carne",
            variants: [
              opt("Carne, pollo o pernil", "Beef, chicken or pork", 21.75),
              opt("Chuleta ahumada", "Smoked pork chop", 22.75),
              opt("Pollo a la plancha", "Grilled chicken", 22.75),
              opt("Bistec", "Steak", 24.75),
              opt("Pork belly", "Pork belly", 24.75),
            ],
          }),
        ],
      },
    ],
  },
  {
    id: "burgers",
    label: { es: "Burgers y hot dogs", en: "Burgers & hot dogs" },
    intro: {
      es: "Pan hecho en casa y carne Angus 90/10 en cada hamburguesa. Todas con papas fritas.",
      en: "House-made buns and premium 90/10 Angus beef in every burger. All served with fries.",
    },
    groups: [
      {
        id: "burgers",
        title: same("Burgers"),
        items: [
          dish("bacon-junior", "Bacon Junior Burger", 9.99, {
            es: "Carne Angus, tocineta, queso americano y ketchup.",
            en: "Angus beef patty, bacon, American cheese and ketchup.",
          }),
          dish("fire-soul", "Fire Soul", 21, {
            es: "Carne, cebolla a la plancha, jalapeño, lechuga, provolone y salsa de mayo y ajo.",
            en: "Beef patty, grilled onion, jalapeño, lettuce, provolone and garlic-mayo sauce.",
          }),
          dish("hamburguesa-sencilla", "Hamburguesa Sencilla", undefined, {
            es: "Una proteína, tocineta, jamón, cheddar, repollo, papitas, mayo de ajo y cilantro y ketchup.",
            en: "One protein, bacon, ham, cheddar, cabbage, potato sticks, garlic-cilantro mayo and ketchup.",
          }, {
            variants: [opt("Carne, pollo o chuleta", "Beef, grilled chicken or pork chop", 19), opt("Bistec", "Steak", 20)],
          }),
          dish("hamburguesa-tia-yaya", "Hamburguesa Tía Yaya", 25, {
            es: "Bistec, pollo a la plancha, chuleta, queso frito, cheddar, tocineta, jamón, repollo, papitas, mayo de ajo y cilantro y ketchup.",
            en: "Grilled steak, grilled chicken, pork chop, fried cheese, cheddar, bacon, ham, cabbage, potato sticks, garlic-cilantro mayo and ketchup.",
          }),
        ],
      },
      {
        id: "hot-dogs",
        title: same("Hot dogs"),
        items: [
          dish("soul-hot-dog", "Soul Hot Dog", 10.75, {
            es: "Salchicha, maíz y cebolla a la plancha, repollo, papitas, mayo de ajo y cilantro, ketchup y parmesano.",
            en: "Sausage, grilled corn, grilled onions, cabbage, potato sticks, garlic-cilantro mayo, ketchup and Parmesan.",
          }, { favorite: true }),
          dish("indiomara", "Indiomara Hot Dog", 8.75, {
            es: "Salchicha, repollo, papitas, cebolla en cubos, mayo de ajo y cilantro, ketchup y parmesano.",
            en: "Sausage, cabbage, potato sticks, diced onions, garlic-cilantro mayo, ketchup and Parmesan.",
          }),
          dish("indiomara-recargado", "Indiomara Recargado", undefined, {
            es: "El Indiomara con la proteína que elijas.",
            en: "The Indiomara hot dog plus your choice of protein.",
          }, {
            variants: [
              opt("Pollo, carne, pernil o carne glaseada", "Chicken, beef, pork or dark glazed beef", 11.75),
              opt("Bistec o pollo a la plancha", "Steak or grilled chicken", 13.75),
            ],
          }),
          dish("maracaibo", "Maracaibo Hot Dog", 11.75, {
            es: "Salchicha, repollo, papitas, ketchup, mayo de ajo y cilantro y parmesano, con una rebanada de queso blanco suave.",
            en: "Sausage, cabbage, potato sticks, ketchup, garlic-cilantro mayo and Parmesan, topped with a slice of soft white cheese.",
          }),
        ],
      },
      {
        id: "kids",
        title: { es: "Niños", en: "Kids" },
        items: [dish("kids-pizza", "Pizza", 11), dish("kids-tenders", "Tenders", 11)],
      },
    ],
  },
  {
    id: "dulces-bebidas",
    label: { es: "Dulces y bebidas", en: "Sweets & drinks" },
    groups: [
      {
        id: "sweets",
        title: { es: "Dulces", en: "Sweets" },
        items: [dish("churros", "Churros (5)", 18.5), dish("muffins", "Muffins", 3)],
      },
      {
        id: "drinks",
        kind: "drink",
        title: { es: "Bebidas", en: "Drinks" },
        items: [
          dish("malta", "Maltas", 4),
          dish("frescolita", "Frescolita", 4),
          dish("nestea", "Nestea", 4.5),
          dish("jamaica", "Jamaica", 4),
          dish("fountain", "Fountain Drink", 4, undefined, { nameEs: "Refresco de fuente" }),
          dish("orange-juice", "Orange Juice", 5, undefined, { nameEs: "Jugo de naranja" }),
          dish("natural-juice", "Natural Fruit Juices", 6, {
            es: "Parchita, guayaba, mora o guanábana. Con leche, $2 más.",
            en: "Passion fruit, guava, blackberry or soursop. Add milk for $2.",
          }, { nameEs: "Jugos naturales" }),
        ],
      },
    ],
  },
  {
    id: "cafe",
    label: { es: "Café", en: "Coffee" },
    intro: { es: "Espresso, café de autor y bebidas para quien no toma café.", en: "Espresso, signature coffee and drinks for non-coffee fans." },
    groups: [
      {
        id: "coffee",
        kind: "drink",
        title: { es: "Café", en: "Coffee" },
        items: [
          dish("espresso", "Espresso", 3),
          dish("cortado", "Cortado", 4),
          dish("latte", "Latte", 5, { es: "Dos shots y leche.", en: "Two shots and milk." }),
          dish("cappuccino", "Cappuccino", 5, { es: "Dos shots y leche.", en: "Two shots and milk." }),
          dish("mocca", "Mocca", 5, { es: "Dos shots, leche y chocolate.", en: "Two shots, milk and chocolate." }),
          dish("havana", "Havana", 5, { es: "Dos shots, leche y leche condensada.", en: "Two shots, milk and condensed milk." }),
          dish("marroncito", "Marroncito", 6),
        ],
      },
      {
        id: "signature",
        kind: "drink",
        title: { es: "Café de autor", en: "Signature coffee" },
        items: [
          dish("pistachio-signature", "Pistachio Signature", 7, {
            es: "Borde de crema de pistacho, dos shots, crema y leche.",
            en: "Pistachio cream rim, two shots, cream and milk.",
          }, { favorite: true }),
          dish("affogato", "Affogato", 7, {
            es: "Dos shots, helado de vainilla y borde de crema de pistacho.",
            en: "Two shots, vanilla ice cream and a pistachio cream rim.",
          }),
          dish("pirulin", "Pirulín", 7),
          dish("cococream", "Cococream", 7),
          dish("nutella-signature", "Nutella Signature", 7),
          dish("chocolate-dubai", "Chocolate Dubai", 7),
          dish("protein-latte", "Protein Latte", 7),
          dish("ube-vanilla", "Ube Vanilla Latte", 7),
          dish("mocada-frapuccino", "Mocada Frapuccino", 7),
          dish("caramel-frappe", "Caramel Frappe", 7),
          dish("cookies-cream-frappe", "Cookies and Cream Frappe", 7),
        ],
      },
      {
        id: "no-coffee",
        kind: "drink",
        title: { es: "¿No eres de café?", en: "Not a coffee fan?" },
        items: [
          dish("chicha", "Chicha", 7.75, {
            es: "Fría, dulce y cremosa, con un toque de canela.",
            en: "Cold, sweet, milky, with a touch of cinnamon.",
          }),
          dish("cerelac", "Cerelac", 6, {
            es: "Cremosa y nostálgica, con el cereal de la infancia.",
            en: "A creamy, nostalgic twist on your favorite baby cereal.",
          }),
          dish("toddy", "Toddy", 6, {
            es: "Como la leche con chocolate, pero venezolana.",
            en: "Like chocolate milk, but Venezuelan.",
          }),
          dish("hot-chocolate", "Hot Chocolate", 6, {
            es: "Espeso y cremoso, con mucha alma.",
            en: "Rich and creamy, with a whole lotta soul.",
          }, { nameEs: "Chocolate caliente" }),
        ],
      },
      {
        id: "refreshers",
        kind: "drink",
        title: same("Refreshers"),
        items: [
          dish("blue-torito", "Blue Torito", 7),
          dish("dralemonade", "Dralemonade", 7),
          dish("pinasoul", "Piñasoul", 7),
          dish("cranrosa", "Cranrosa", 7),
          dish("flor-spicy", "Flor Spicy", 7),
          dish("passionflor", "Passionflor", 7),
          dish("cocada", "Cocada", 7),
        ],
      },
      {
        id: "matcha",
        kind: "drink",
        title: same("Matcha"),
        items: [
          dish("mora-matcha", "Mora Matcha", 7, undefined),
          dish("parcha-matcha", "Parcha Matcha", 7, undefined),
          dish("orange-matcha", "Orange Matcha", 7, undefined, { nameEs: "Matcha de naranja" }),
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
  favorite?: boolean;
  glutenFree?: boolean;
  image?: string;
  /** Categoría a la que pertenece (para enlazar desde destacados). */
  categoryId: string;
};

export type MenuGroup = { id: string; title: string; note?: string; kind?: GroupKind; items: MenuItem[] };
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
      kind: g.kind,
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
        favorite: i.favorite,
        glutenFree: i.glutenFree,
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
 * Fotos reales de platos, recortadas de las fotos de estudio y de los menús impresos del cliente.
 * Corn Ribs y cachapa: fotos de estudio. Arepa Reina Pepiada y Pabellón Tower: menú impreso en alta resolución.
 */
export const dishPhotos = {
  "corn-ribs": { src: "/images/platos/corn-ribs-v3.webp", width: 1476, height: 889 },
  "cachapa-queso": { src: "/images/platos/cachapa-v3.webp", width: 1418, height: 925 },
  "arepa-reina": { src: "/images/platos/arepa-reina-v3.webp", width: 904, height: 561 },
  "pabellon-tower": { src: "/images/platos/pabellon-tower-v3.webp", width: 825, height: 489 },
} as const;

export type DishPhotoId = keyof typeof dishPhotos;

/**
 * Los tres maíces de los paneles de luz del local, cada uno con la comida que carga
 * (identificadas por el cliente): arepa, empanada y mandoca. Los tres son de maíz.
 * El precio sale de la carta: el mínimo del grupo ("desde") o el del plato.
 */
const STAPLES = [
  {
    id: "arepa",
    panel: { src: "/images/paneles/maiz-hd-1.png", ratio: "594 / 960" },
    name: { es: "Arepa", en: "Arepa" },
    line: {
      es: "Asada o frita, con pollo o carne mechada, pernil, bistec y más.",
      en: "Grilled or fried, with shredded chicken or beef, pulled pork, steak and more.",
    },
    category: "arepas",
    group: "arepas-asadas",
  },
  {
    id: "empanada",
    panel: { src: "/images/paneles/maiz-hd-2.png", ratio: "551 / 960" },
    name: { es: "Empanada", en: "Empanada" },
    line: {
      es: "De masa de maíz y sin gluten. La de pabellón es la favorita de la casa.",
      en: "Corn dough and gluten free. The pabellón one is the house favorite.",
    },
    category: "clasicos",
    group: "empanadas",
  },
  {
    id: "mandoca",
    panel: { src: "/images/paneles/maiz-hd-3.png", ratio: "619 / 960" },
    name: { es: "Mandoca", en: "Mandoca" },
    line: { es: "Aro dulce de harina de maíz con queso.", en: "A sweet cornmeal and cheese ring." },
    category: "clasicos",
    item: "mandocas",
  },
] as const;

export type Staple = {
  id: string;
  panel: { src: string; ratio: string };
  name: string;
  line: string;
  category: string;
  price: number;
  /** true si el precio es "desde" (el más bajo de varios). */
  from: boolean;
};

export function getStaples(lang: Locale): Staple[] {
  const menu = getMenu(lang);
  return STAPLES.map((s) => {
    const cat = menu.find((c) => c.id === s.category);
    const items =
      "group" in s
        ? (cat?.groups.find((g) => g.id === s.group)?.items ?? [])
        : (cat?.groups.flatMap((g) => g.items).filter((i) => i.id === s.item) ?? []);
    const prices = items.flatMap((i) => (i.variants?.length ? i.variants.map((v) => v.price) : i.price != null ? [i.price] : []));
    if (!prices.length) throw new Error(`Sin precio en la carta para ${s.id}`);
    return {
      id: s.id,
      panel: s.panel,
      name: s.name[lang],
      line: s.line[lang],
      category: s.category,
      price: Math.min(...prices),
      from: new Set(prices).size > 1,
    };
  });
}

/** Foto del café protagonista de la portada (recortada del menú de café MC02). */
export const heroCoffee = {
  itemId: "pistachio-signature",
  photo: { src: "/images/cafe/pistachio-signature-v6.webp", width: 827, height: 795 },
};

/** Platos para "Para conocer la casa": todos con foto real. `label` sustituye al nombre del menú. */
export const featured: { id: DishPhotoId; label?: L }[] = [
  { id: "arepa-reina", label: { es: "Arepa Reina Pepiada", en: "Reina Pepiada arepa" } },
  { id: "corn-ribs" },
  { id: "cachapa-queso", label: { es: "Cachapa con queso", en: "Cachapa with cheese" } },
  { id: "pabellon-tower" },
];

/** Ilustraciones de línea disponibles (respaldo cuando un plato no tiene foto). */
export type DishArtKind = "corn-ribs" | "tequenos" | "arepa-plate" | "desgranado";

/** Conteos reales de la carta, para las cifras de la portada. */
export function menuStats(lang: Locale) {
  const menu = getMenu(lang);
  const groups = menu.flatMap((c) => c.groups);
  const dishes = groups.filter((g) => !g.kind).reduce((n, g) => n + g.items.length, 0);
  const signature = groups.find((g) => g.id === "signature")?.items.length ?? 0;
  return { dishes, categories: menu.length, signature };
}

/** Bebidas de café de autor, para la sección de café. */
export function getSignatureCoffee(lang: Locale): MenuItem[] {
  return getMenu(lang).flatMap((c) => c.groups).find((g) => g.id === "signature")?.items ?? [];
}

/* ---------- Bebida de temporada ---------- */

/** Temporada actual del menú de café. Actualizar o poner `active: false` al cambiar de temporada. */
export const season = {
  active: true,
  label: { es: "temporada navideña", en: "the holiday season" } as L,
  /** Foto real de Instagram (caso de éxito). */
  drink: {
    name: "Feeling Festive",
    image: {
      src: "/images/bebida-festiva.webp",
      alt: {
        es: "Bebida festiva con crema batida y borde de chocolate cubierto de chispas rojas, verdes y blancas",
        en: "Festive drink topped with whipped cream and a chocolate rim covered in red, green and white sprinkles",
      } as L,
    },
  },
};
