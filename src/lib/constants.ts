// Incrementos de precio por personalización (en euros)
export const PRICING_ADDONS = {
  CUSTOM_NAME_NUMBER: 15, // Precio por añadir nombre y dorsal
  PLAYER_VERSION: 10, // Incremento por versión jugador (más ajustada/transpirable)
  PATCH: 5, // Incremento por CADA parche (o por pack, como decidas)
  KIDS_FULL_KIT: 5, // Incremento por equipación completa de niño (pantalón incluido)
  ADULT_FULL_KIT: 15, // Incremento por pedir pantalón en tallas de adulto
};

export const ADULT_SIZES = ["S", "M", "L", "XL", "XXL"];
export const KIDS_SIZES = ["16", "18", "20", "22", "24", "26", "28"];

// Lista de parches de prueba
// Las imágenes pueden ser URLs de prueba por ahora. Luego las cambias por las de tu bucket de Supabase.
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
