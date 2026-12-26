import type { Locale } from "./config";

/** Textos de interfaz y secciones. Los datos del menú viven en src/data/menu.ts. */
const es = {
  meta: {
    title: "Maíz Soul by Tía Yaya · Cocina venezolana en Smyrna, TN",
    description:
      "Restaurante venezolano en Smyrna, Tennessee: arepas, empanadas, tequeños, pabellón, hallacas y un menú de café que cambia con cada temporada.",
    ogDescription: "Sabor venezolano con alma, en Smyrna, TN.",
  },
  nav: {
    label: "Principal",
    menu: "Menú",
    cafe: "Café",
    visit: "Visítanos",
    switchTo: "English",
    switchLabel: "View this page in English",
  },
  hero: {
    title: "Sabor venezolano con alma",
    lead: "Arepas, empanadas, tequeños y café de temporada. Cocina venezolana de casa en 15\u00a0N\u00a0Lowry\u00a0St, Smyrna.",
    menu: "Ver el menú",
    directions: "Cómo llegar",
    callTo: "Llamar al",
    stats: { dishes: "Platos en la carta", categories: "Secciones del menú", drinks: "Bebidas especiales" },
    platesAlt: "Corn Ribs y empanadas servidas en Maíz Soul",
  },
  alma: {
    title: "La cocina venezolana de casa",
    p1: "Maíz Soul es la cocina de Tía Yaya en Smyrna: la comida que se sirve en una casa venezolana cuando llega visita. Arepas, empanadas, tequeños, pabellón y hallacas.",
    p2: "Todo empieza en el maíz. Le da nombre a la casa y es la base de cada arepa.",
    panels: "En el salón: tres paneles de luz, tres maíces.",
  },
  featured: {
    title: "Para conocer la casa",
    lead: "Cuatro platos para la primera visita, del desayuno a los pasapalos.",
    cta: "Ver en el menú",
  },
  menu: {
    title: "El menú",
    lead: "Desayuno, almuerzo y pasapalos. Precios en dólares; confirma disponibilidad en caja.",
    tabs: "Categorías del menú",
    ask: "Pregunta en caja",
    pending: "Precio por confirmar con el restaurante",
  },
  wings: {
    title: "Jueves de alitas: la segunda orden a mitad de precio",
    body: "Diez alitas por {price}, en Buffalo, Ranch o BBQ.",
  },
  cafe: {
    title: "Un café que cambia con la temporada",
    body: "Cada temporada trae su propio menú de café. Ahora: {season}. Pregunta también por la chicha.",
    foot: "Sabores y precios del momento en caja.",
    caption: "{name}, del menú de {season}.",
  },
  social: {
    lead: "Platos recién servidos, campañas de temporada y el equipo en la cocina.",
    cta: "Seguir en Instagram",
  },
  visit: {
    title: "Te esperamos en Smyrna",
    addressLabel: "Dirección",
    hours: "Horario",
    hoursValue: "Por confirmar",
    phone: "Teléfono",
    email: "Correo",
    instagram: "Instagram",
    directions: "Cómo llegar",
    call: "Llamar",
    map: "Mapa",
    openMap: "Abrir en Google Maps",
  },
  bar: { label: "Acciones rápidas", menu: "Menú", directions: "Cómo llegar", call: "Llamar" },
  footer: {
    closing: "Hecho con alma, como la comida de Tía Yaya.",
    credits: "Identidad de marca por OnBoard Marketing Solutions",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Maíz Soul by Tía Yaya · Venezuelan food in Smyrna, TN",
    description:
      "Venezuelan restaurant in Smyrna, Tennessee: arepas, empanadas, tequeños, pabellón, hallacas and a coffee menu that changes every season.",
    ogDescription: "Venezuelan food with soul, in Smyrna, TN.",
  },
  nav: {
    label: "Main",
    menu: "Menu",
    cafe: "Coffee",
    visit: "Visit",
    switchTo: "Español",
    switchLabel: "Ver esta página en español",
  },
  hero: {
    title: "Venezuelan food with soul",
    lead: "Arepas, empanadas, tequeños and seasonal coffee. Home-style Venezuelan cooking at 15\u00a0N\u00a0Lowry\u00a0St, Smyrna.",
    menu: "See the menu",
    directions: "Get directions",
    callTo: "Call",
    stats: { dishes: "Dishes on the menu", categories: "Menu sections", drinks: "Specialty drinks" },
    platesAlt: "Corn Ribs and empanadas served at Maíz Soul",
  },
  alma: {
    title: "Venezuelan home cooking",
    p1: "Maíz Soul is Tía Yaya's kitchen in Smyrna: the food a Venezuelan family puts on the table when company comes over. Arepas, empanadas, tequeños, pabellón and hallacas.",
    p2: "It all starts with corn. It gives the place its name and it is the base of every arepa.",
    panels: "In the dining room: three light panels, three corns.",
  },
  featured: {
    title: "Where to start",
    lead: "Four dishes for a first visit, from breakfast to Venezuelan finger food.",
    cta: "See it on the menu",
  },
  menu: {
    title: "The menu",
    lead: "Breakfast, lunch and Venezuelan finger food. Prices in US dollars; ask at the counter about availability.",
    tabs: "Menu categories",
    ask: "Ask at the counter",
    pending: "Price to be confirmed with the restaurant",
  },
  wings: {
    title: "Wing Thursdays: second order half off",
    body: "Ten wings for {price}: Buffalo, Ranch or BBQ.",
  },
  cafe: {
    title: "Coffee that changes with the season",
    body: "Every season brings its own coffee menu. Right now: {season}. Ask about chicha too.",
    foot: "Ask at the counter for today's flavors and prices.",
    caption: "{name}, from the menu for {season}.",
  },
  social: {
    lead: "Fresh plates, seasonal specials and the team in the kitchen.",
    cta: "Follow on Instagram",
  },
  visit: {
    title: "Come see us in Smyrna",
    addressLabel: "Address",
    hours: "Hours",
    hoursValue: "To be confirmed",
    phone: "Phone",
    email: "Email",
    instagram: "Instagram",
    directions: "Get directions",
    call: "Call",
    map: "Map",
    openMap: "Open in Google Maps",
  },
  bar: { label: "Quick actions", menu: "Menu", directions: "Directions", call: "Call" },
  footer: {
    closing: "Made with soul, like Tía Yaya's cooking.",
    credits: "Brand identity by OnBoard Marketing Solutions",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

/** Sustituye {clave} en una cadena. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? `{${k}}`);
