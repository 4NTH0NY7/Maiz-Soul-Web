/**
 * Identidad y datos de contacto de Maíz Soul by Tía Yaya.
 * Fuente: caso de éxito de OnBoard Marketing Solutions (PDF).
 * Los textos de interfaz por idioma están en src/i18n/dictionary.ts.
 */

export const brand = {
  name: "Maíz Soul",
  byline: "by Tía Yaya",
  fullName: "Maíz Soul by Tía Yaya",

  colors: {
    maiz: "#516331",
    cafe: "#664229",
    arepa: "#F1BE71",
    crema: "#F2E2CB",
  },

  contact: {
    phone: "615 202 5782",
    phoneHref: "tel:+16152025782",
    email: "maizsoul@gmail.com",
    emailHref: "mailto:maizsoul@gmail.com",
  },

  address: {
    street: "15 N Lowry St",
    city: "Smyrna",
    region: "TN",
    postalCode: "37167",
    country: "US",
    oneLine: "15 N Lowry St, Smyrna, TN 37167",
  },

  maps: {
    url: "https://www.google.com/maps/search/?api=1&query=15+N+Lowry+St%2C+Smyrna%2C+TN+37167",
  },

  /**
   * Mapa propio (MapLibre + OpenStreetMap). Coordenadas de OpenStreetMap para 15 N Lowry St;
   * si el pin no cae exacto en la puerta, corrige lng/lat aquí.
   */
  map: {
    lng: -86.51994,
    lat: 35.98341,
    zoom: 16.2,
    style: "https://tiles.openfreemap.org/styles/positron",
  },

  /** PENDIENTE: el PDF no trae horario. Mientras `confirmed` sea false se muestra "Por confirmar". */
  hours: {
    confirmed: false,
    rows: [] as { days: { es: string; en: string }; time: string }[],
  },

  /**
   * PENDIENTE: modelo de servicio (¿se pide en caja y se lleva a la mesa?).
   * Mientras sea null no se menciona en la página.
   */
  service: null as null | { es: string; en: string },

  /**
   * Escena 3D de Spline para la portada.
   * Deja `sceneUrl` vacío para usar solo la ilustración de respaldo.
   * Ejemplo: "https://prod.spline.design/XXXX/scene.splinecode"
   */
  spline: {
    sceneUrl: "",
    timeoutMs: 8000,
  },
};

export type Brand = typeof brand;
