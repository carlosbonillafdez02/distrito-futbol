// Incrementos de precio por personalización (en euros)
export const PRICING_ADDONS = {
  CUSTOM_NAME_NUMBER: 15, // Precio por añadir nombre y dorsal
  PLAYER_VERSION: 10, // Incremento por versión jugador (más ajustada/transpirable)
  PATCH: 5, // Incremento por CADA parche
  KIDS_FULL_KIT: 5, // Incremento por equipación completa de niño (pantalón incluido)
  ADULT_FULL_KIT: 15, // Incremento por pedir pantalón en tallas de adulto
};

// Tallas centralizadas por tipo/categoría según proveedor
export const SIZES_BY_TYPE = {
  fan: ["S", "M", "L", "XL", "XXL", "3XL", "4XL"], // Sección 1: Aficionado[cite: 1]
  player: ["S", "M", "L", "XL", "XXL", "3XL"], // Sección 2: Jugador[cite: 1]
  women: ["S", "M", "L", "XL"], // Sección 3: Mujer[cite: 1]
  kids: ["16", "18", "20", "22", "24", "26", "28"], // Sección 4: Niños[cite: 1]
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

// REDES SOCIALES

export const INSTAGRAM_URL = "https://instagram.com/distritofutbol_es";
export const TIKTOK_URL = "https://www.tiktok.com/@distritofutbol_es";
export const EMAIL_URL = "mailto:distritofutbol12@gmail.com";
