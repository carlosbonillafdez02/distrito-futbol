// Incrementos de precio por personalización (en euros)
export const PRICING_ADDONS = {
  CUSTOM_NAME_NUMBER: 2.99, // Precio por añadir nombre y dorsal
  PATCH: 1.49, // Incremento por CADA parche
  ADULT_FULL_KIT: 12.99, // Incremento por pedir pantalón en tallas de adulto
};

// Lista de parches disponibles
export const AVAILABLE_PATCHES = [
  {
    id: "none",
    name: "Sin parches",
    image: null,
  },
  // --- LIGAS NACIONALES ---
  {
    id: "laliga",
    name: "LaLiga EA Sports",
    image: "/img/patches/laliga.jpg",
  },
  {
    id: "prem",
    name: "Premier League",
    image: "/img/patches/premier-league.webp",
  },
  {
    id: "serie-a",
    name: "Serie A Enilive",
    image: "/img/patches/serie-a.jpg",
  },
  {
    id: "bundesliga",
    name: "Bundesliga",
    image: "/img/patches/bundesliga.jpg",
  },
  {
    id: "ligue-1",
    name: "Ligue 1 McDonald's",
    image: "/img/patches/ligue-1.jpg",
  },
  // --- COMPETICIONES EUROPEAS (UEFA) ---
  {
    id: "ucl-starball",
    name: "Champions League (Starball)",
    image: "/img/patches/ucl-starball.webp",
  },
  {
    id: "uel",
    name: "Europa League",
    image: "/img/patches/europa-league.jpg",
  },
  {
    id: "uecl",
    name: "Conference League",
    image: "/img/patches/conference-league.jpg",
  },
  {
    id: "fifa-world-cup",
    name: "Mundial 2026",
    image: "/img/patches/world-cup26.webp",
  },
];

// REDES SOCIALES y CONTACTO
export const INSTAGRAM_URL = "https://instagram.com/distritofutbol_es";
export const TIKTOK_URL = "https://www.tiktok.com/@distritofutbol_es";
export const CONTACT_EMAIL = "info@distrito-futbol.com";
export const EMAIL_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=" +
  CONTACT_EMAIL +
  "&su=Consulta&body=Hola,%20tengo%20una%20consulta...";
