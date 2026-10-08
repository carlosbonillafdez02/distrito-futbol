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

// Lista de parches de prueba
export const AVAILABLE_PATCHES = [
  {
    id: "none",
    name: "Sin parches",
    image: null,
  },
  {
    id: "laliga",
    name: "LaLiga EA Sports",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/LaLiga_logo_2023.svg/1024px-LaLiga_logo_2023.svg.png",
  },
  {
    id: "ucl",
    name: "Champions League",
    image:
      "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/UEFA_Champions_League_logo_2.svg/1200px-UEFA_Champions_League_logo_2.svg.png",
  },
  {
    id: "prem",
    name: "Premier League",
    image:
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/1200px-Premier_League_Logo.svg.png",
  },
];

// REDES SOCIALES

export const INSTAGRAM_URL = "https://instagram.com/distritofutbol_es";
export const TIKTOK_URL = "https://www.tiktok.com/@distritofutbol_es";
export const EMAIL_URL = "mailto:distritofutbol12@gmail.com";