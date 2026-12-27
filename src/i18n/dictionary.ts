import type { Locale } from "./config";

/** Textos de interfaz y secciones. Los datos del menú viven en src/data/menu.ts. */
const es = {
  meta: {
    title: "Maíz Soul by Tía Yaya · Cocina venezolana en Smyrna, TN",
    description:
      "Restaurante venezolano en Smyrna, Tennessee: arepas, empanadas, tequeños, cachapas, pabellón y café de autor.",
    ogDescription: "Sabor venezolano con alma, en Smyrna, TN.",
  },
  nav: {
    label: "Principal",
    menu: "Menú",
    cafe: "Café",
    about: "Nosotros",
    visit: "Visítanos",
    call: "Llamar",
    switchTo: "English",
    switchLabel: "View this page in English",
  },
  hero: {
    title: "Sabor venezolano con alma",
    lead: "Arepas, cachapas, tequeños y café de autor. Cocina venezolana de casa en 15\u00a0N\u00a0Lowry\u00a0St, Smyrna.",
    menu: "Ver el menú",
    directions: "Cómo llegar",
    callTo: "Llamar al",
    stats: { dishes: "Platos en la carta", categories: "Secciones del menú", signature: "Cafés de autor" },
    platesAlt: "Pistachio Signature: café con borde de crema de pistacho y arte latte, junto a un plato de Corn Ribs",
  },
  alma: {
    title: "La cocina venezolana de casa",
    p1: "Maíz Soul es la cocina de Tía Yaya en Smyrna: la comida que se sirve en una casa venezolana cuando llega visita. Arepas, cachapas, empanadas, tequeños y pabellón.",
    p2: "Todo empieza en el maíz. Le da nombre a la casa y está en la arepa, la empanada y la mandoca.",
    from: "Desde",
    see: "Ver en el menú",
  },
  featured: {
    title: "Para conocer la casa",
    lead: "Cuatro platos para la primera visita, de la arepa al pabellón.",
    cta: "Ver en el menú",
  },
  menu: {
    title: "El menú",
    lead: "Del desayuno al café de la tarde. Precios en dólares; confirma disponibilidad en caja.",
    favorite: "Favorito de la casa",
    glutenFree: "Sin gluten",
    tabs: "Categorías del menú",
    ask: "Pregunta en caja",
    pending: "Precio por confirmar con el restaurante",
  },
  wings: {
    title: "Jueves de alitas: la segunda orden a mitad de precio",
    body: "Diez alitas por {price}, en Buffalo, Ranch o BBQ.",
  },
  cafe: {
    title: "Café de autor",
    body: "Once cafés de la casa, del Pistachio Signature al Chocolate Dubai. Además, cada temporada trae su bebida: ahora, {season}.",
    price: "Todos a {price}",
    more: "Ver todo el menú de café",
    caption: "{name}, del menú de {season}.",
  },
  about: {
    label: "Sobre nosotros",
    title: "Una casa venezolana en Smyrna",
    body: "Maíz Soul by Tía Yaya es un restaurante venezolano en 15\u00a0N\u00a0Lowry\u00a0St, Smyrna, Tennessee. Servimos del desayuno al café de la tarde, con la cocina que se hace en casa.",
    nameTitle: "Lo que dice el nombre",
    name: [
      { word: "Maíz", line: "Por el ingrediente que sostiene la cocina venezolana." },
      { word: "Soul", line: "Por el alma de la comida de casa, la que se sirve cuando llega visita." },
      { word: "by Tía Yaya", line: "Por la cocina que firma la casa." },
    ],
  },
  social: {
    title: "Síguenos en Instagram",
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
      "Venezuelan restaurant in Smyrna, Tennessee: arepas, empanadas, tequeños, cachapas, pabellón and signature coffee.",
    ogDescription: "Venezuelan food with soul, in Smyrna, TN.",
  },
  nav: {
    label: "Main",
    menu: "Menu",
    cafe: "Coffee",
    about: "About",
    visit: "Visit",
    call: "Call",
    switchTo: "Español",
    switchLabel: "Ver esta página en español",
  },
  hero: {
    title: "Venezuelan food with soul",
    lead: "Arepas, cachapas, tequeños and signature coffee. Home-style Venezuelan cooking at 15\u00a0N\u00a0Lowry\u00a0St, Smyrna.",
    menu: "See the menu",
    directions: "Get directions",
    callTo: "Call",
    stats: { dishes: "Dishes on the menu", categories: "Menu sections", signature: "Signature coffees" },
    platesAlt: "Pistachio Signature: coffee with a pistachio cream rim and latte art, next to a plate of Corn Ribs",
  },
  alma: {
    title: "Venezuelan home cooking",
    p1: "Maíz Soul is Tía Yaya's kitchen in Smyrna: the food a Venezuelan family puts on the table when company comes over. Arepas, cachapas, empanadas, tequeños and pabellón.",
    p2: "It all starts with corn. It gives the place its name, and it is in every arepa, empanada and mandoca.",
    from: "From",
    see: "View menu",
  },
  featured: {
    title: "Where to start",
    lead: "Four dishes for a first visit, from arepas to pabellón.",
    cta: "See it on the menu",
  },
  menu: {
    title: "The menu",
    lead: "From breakfast to afternoon coffee. Prices in US dollars; ask at the counter about availability.",
    favorite: "House favorite",
    glutenFree: "Gluten free",
    tabs: "Menu categories",
    ask: "Ask at the counter",
    pending: "Price to be confirmed with the restaurant",
  },
  wings: {
    title: "Wing Thursdays: second order half off",
    body: "Ten wings for {price}: Buffalo, Ranch or BBQ.",
  },
  cafe: {
    title: "Signature coffee",
    body: "Eleven house coffees, from the Pistachio Signature to Chocolate Dubai. And every season brings its own drink: right now, {season}.",
    price: "All {price}",
    more: "See the full coffee menu",
    caption: "{name}, from the menu for {season}.",
  },
  about: {
    label: "About us",
    title: "A Venezuelan home in Smyrna",
    body: "Maíz Soul by Tía Yaya is a Venezuelan restaurant at 15\u00a0N\u00a0Lowry\u00a0St, Smyrna, Tennessee. We serve from breakfast to afternoon coffee, with the food that gets made at home.",
    nameTitle: "What the name says",
    name: [
      { word: "Maíz", line: "Corn: the ingredient that holds Venezuelan cooking together." },
      { word: "Soul", line: "The soul of home cooking, the kind that comes out when guests arrive." },
      { word: "by Tía Yaya", line: "The kitchen that signs the house." },
    ],
  },
  social: {
    title: "Follow us on Instagram",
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
