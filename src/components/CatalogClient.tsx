"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import SizeGuideModal from "@/components/SizeGuideModal";
import { Product } from "@/types/product";
import {
  Search,
  X,
  Filter,
  MessageCircle,
  Mail,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  EMAIL_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
} from "@/lib/constants";

type Props = {
  products: Product[];
};

const ITEMS_PER_PAGE = 12;

// Función auxiliar para eliminar tildes y pasar a minúsculas en las búsquedas
const normalizeText = (text: string | null | undefined): string => {
  if (!text) return "";
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
};

// Determina si un producto pertenece a la temporada actual (2026/27 o no Retro)
const isCurrentSeason = (p: Product): boolean => {
  const name = normalizeText(p.name);
  const category = normalizeText(p.category);
  const tags = (p.tags || []).map((t: string) => normalizeText(t));

  if (
    name.includes("2026/27") ||
    name.includes("26/27") ||
    name.includes("2026-27") ||
    tags.some((t) => t.includes("2026/27") || t.includes("26/27"))
  ) {
    return true;
  }

  // Si tiene categoría definida y no es "retro", es equipación de temporada actual
  if (category && category !== "retro") {
    return true;
  }

  return false;
};

// Determina si es una camiseta de mujer
const isWomanProduct = (p: Product): boolean => {
  const audience = normalizeText(p.audience);
  const name = normalizeText(p.name);
  return audience === "mujer" || audience === "woman" || name.includes("mujer");
};

// Prioridad secundaria dentro de la temporada actual (Local -> Visitante -> Tercera -> Resto)
const getKitOrderPriority = (p: Product): number => {
  const name = normalizeText(p.name);
  if (name.includes("local") || name.includes("primera")) return 0;
  if (name.includes("visitante") || name.includes("segunda")) return 1;
  if (name.includes("tercera")) return 2;
  if (name.includes("cuarta") || name.includes("portero")) return 3;
  return 4;
};

export default function CatalogClient({ products }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Estados locales para modales y popovers
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [showVersionInfo, setShowVersionInfo] = useState(false);

  // Estados locales de filtros para respuesta instantánea (0ms)
  const [currentSearch, setCurrentSearch] = useState(
    () => searchParams.get("q") || "",
  );
  const [currentProductType, setCurrentProductType] = useState(
    () => searchParams.get("product_type") || "",
  );
  const [currentLeague, setCurrentLeague] = useState(
    () => searchParams.get("league") || "",
  );
  const [currentTeam, setCurrentTeam] = useState(
    () => searchParams.get("team") || "",
  );
  const [currentCategory, setCurrentCategory] = useState(
    () => searchParams.get("category") || "",
  );
  const [currentVersion, setCurrentVersion] = useState(
    () => searchParams.get("version") || "",
  );

  const rawGender = searchParams.get("gender") || "";
  const legacyIsWomen = searchParams.get("isWomen") === "true";
  const [currentGender, setCurrentGender] = useState(
    () => rawGender || (legacyIsWomen ? "woman" : ""),
  );

  const [currentPage, setCurrentPage] = useState(() =>
    Math.max(1, parseInt(searchParams.get("page") || "1", 10)),
  );
  const [localSearch, setLocalSearch] = useState(currentSearch);

  // Sincronizar la URL sin llamar al servidor (sin bloqueos de red)
  const syncUrl = useCallback(
    (newParams: {
      q?: string;
      product_type?: string;
      league?: string;
      team?: string;
      category?: string;
      version?: string;
      gender?: string;
      page?: number;
    }) => {
      const params = new URLSearchParams();

      if (newParams.q) params.set("q", newParams.q);
      if (newParams.product_type)
        params.set("product_type", newParams.product_type);
      if (newParams.league) params.set("league", newParams.league);
      if (newParams.team) params.set("team", newParams.team);
      if (newParams.category) params.set("category", newParams.category);
      if (newParams.version) params.set("version", newParams.version);
      if (newParams.gender) params.set("gender", newParams.gender);
      if (newParams.page && newParams.page > 1)
        params.set("page", newParams.page.toString());

      const query = params.toString();
      const newUrl = query ? `${pathname}?${query}` : pathname;

      window.history.replaceState(null, "", newUrl);
    },
    [pathname],
  );

  // Actualizar filtros al instante
  const updateFilter = (key: string, value: string) => {
    let newQ = currentSearch;
    let newProductType = currentProductType;
    let newLeague = currentLeague;
    let newTeam = currentTeam;
    let newCat = currentCategory;
    let newVer = currentVersion;
    let newGen = currentGender;
    let newPage = 1; // Al cambiar un filtro, volvemos a la página 1

    if (key === "q") newQ = value;
    if (key === "product_type") {
      newProductType = value;
      newLeague = "";
      newTeam = "";
    }
    if (key === "league") {
      newLeague = value;
      newTeam = "";
    }
    if (key === "team") newTeam = value;
    if (key === "category") newCat = value;
    if (key === "version") newVer = value;
    if (key === "gender") {
      newGen = value;
      newLeague = "";
      newTeam = "";
    }
    if (key === "page") newPage = parseInt(value, 10) || 1;

    setCurrentSearch(newQ);
    setCurrentProductType(newProductType);
    setCurrentLeague(newLeague);
    setCurrentTeam(newTeam);
    setCurrentCategory(newCat);
    setCurrentVersion(newVer);
    setCurrentGender(newGen);
    setCurrentPage(newPage);

    syncUrl({
      q: newQ,
      product_type: newProductType,
      league: newLeague,
      team: newTeam,
      category: newCat,
      version: newVer,
      gender: newGen,
      page: newPage,
    });
  };

  const clearFilters = () => {
    setCurrentSearch("");
    setCurrentProductType("");
    setCurrentLeague("");
    setCurrentTeam("");
    setCurrentCategory("");
    setCurrentVersion("");
    setCurrentGender("");
    setCurrentPage(1);
    setLocalSearch("");

    syncUrl({});
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    syncUrl({
      q: currentSearch,
      product_type: currentProductType,
      league: currentLeague,
      team: currentTeam,
      category: currentCategory,
      version: currentVersion,
      gender: currentGender,
      page: newPage,
    });

    const catalogSection = document.getElementById("catalogo");
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Debounce para la búsqueda de texto
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== currentSearch) {
        updateFilter("q", localSearch);
      }
    }, 300);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localSearch, currentSearch]);

  // ==========================================
  // LÓGICA DE FILTRADO Y ORDENACIÓN PERSONALIZADA
  // ==========================================

  const availableProductTypes = useMemo(() => {
    const types = products
      .map((p) => p.product_type)
      .filter(Boolean) as string[];
    return Array.from(new Set(types)).sort();
  }, [products]);

  const availableCategories = useMemo(() => {
    const categories = products
      .map((p) => p.category)
      .filter(Boolean) as string[];
    return Array.from(new Set(categories)).sort();
  }, [products]);

  // Competiciones dinámicas
  const availableLeagues = useMemo(() => {
    const base = products.filter((p) => {
      if (currentProductType && p.product_type !== currentProductType)
        return false;
      if (currentCategory && p.category !== currentCategory) return false;
      if (currentGender) {
        const matchGen =
          (currentGender === "man" && p.audience === "Adulto") ||
          (currentGender === "woman" && p.audience === "Mujer") ||
          (currentGender === "kid" && p.audience === "Niño");
        if (!matchGen) return false;
      }
      if (currentVersion && p.version !== currentVersion) return false;
      return true;
    });
    const leagues = base.map((p) => p.league).filter(Boolean) as string[];
    return Array.from(new Set(leagues)).sort();
  }, [
    products,
    currentProductType,
    currentCategory,
    currentGender,
    currentVersion,
  ]);

  // Equipos dinámicos ordenados con Real Madrid, Barcelona y Atlético de Madrid primero
  const availableTeams = useMemo(() => {
    const base = products.filter((p) => {
      if (currentProductType && p.product_type !== currentProductType)
        return false;
      if (currentCategory && p.category !== currentCategory) return false;
      if (currentGender) {
        const matchGen =
          (currentGender === "man" && p.audience === "Adulto") ||
          (currentGender === "woman" && p.audience === "Mujer") ||
          (currentGender === "kid" && p.audience === "Niño");
        if (!matchGen) return false;
      }
      if (currentLeague && p.league !== currentLeague) return false;
      if (currentVersion && p.version !== currentVersion) return false;
      return true;
    });
    const teams = base.map((p) => p.team).filter(Boolean) as string[];
    const uniqueTeams = Array.from(new Set(teams));

    return uniqueTeams.sort((a, b) => {
      const teamA = normalizeText(a);
      const teamB = normalizeText(b);

      const getPriority = (t: string) => {
        if (t.includes("real madrid")) return 0;
        if (t.includes("barcelona")) return 1;
        if (t.includes("atletico")) return 2;
        return 3;
      };

      const pA = getPriority(teamA);
      const pB = getPriority(teamB);

      if (pA !== pB) return pA - pB;
      return a.localeCompare(b);
    });
  }, [
    products,
    currentProductType,
    currentCategory,
    currentGender,
    currentLeague,
    currentVersion,
  ]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = normalizeText(currentSearch);

    const filtered = products.filter((p) => {
      const matchSearch =
        currentSearch === "" ||
        normalizeText(p.name).includes(normalizedSearch) ||
        normalizeText(p.team).includes(normalizedSearch) ||
        (p.tags &&
          p.tags.some((tag: string) =>
            normalizeText(tag).includes(normalizedSearch),
          ));

      const matchProductType =
        currentProductType === "" || p.product_type === currentProductType;
      const matchLeague = currentLeague === "" || p.league === currentLeague;
      const matchTeam = currentTeam === "" || p.team === currentTeam;
      const matchCategory =
        currentCategory === "" || p.category === currentCategory;

      const matchGender =
        currentGender === "" ||
        (currentGender === "man" && p.audience === "Adulto") ||
        (currentGender === "woman" && p.audience === "Mujer") ||
        (currentGender === "kid" && p.audience === "Niño");

      const matchVersion =
        currentVersion === "" || p.version === currentVersion;

      return (
        matchSearch &&
        matchProductType &&
        matchLeague &&
        matchTeam &&
        matchCategory &&
        matchGender &&
        matchVersion
      );
    });

    // Ordenar productos:
    // 1. Equipos prioritarios (Real Madrid -> FC Barcelona -> Atlético de Madrid -> Resto alfabético)
    // 2. Dentro de cada equipo: primero temporada actual (no Mujer y no Retro), luego Retro, y al final Mujer
    // 3. Dentro del mismo bloque: Local -> Visitante -> Tercera -> alfabético por nombre
    return filtered.sort((a, b) => {
      const teamA = normalizeText(a.team);
      const teamB = normalizeText(b.team);

      const getPriority = (t: string) => {
        if (t.includes("real madrid")) return 0;
        if (t.includes("barcelona")) return 1;
        if (t.includes("atletico")) return 2;
        return 3;
      };

      const pA = getPriority(teamA);
      const pB = getPriority(teamB);

      if (pA !== pB) return pA - pB;

      const teamCompare = (a.team || "").localeCompare(b.team || "");
      if (teamCompare !== 0) return teamCompare;

      // Las de mujer van al final de cada equipo (priority 1 para mujer, 0 para las demás)
      const womanA = isWomanProduct(a) ? 1 : 0;
      const womanB = isWomanProduct(b) ? 1 : 0;
      if (womanA !== womanB) return womanA - womanB;

      // Priorizar temporada actual frente a Retro dentro del mismo equipo (excluyendo mujer que ya va al final)
      const currentA = isCurrentSeason(a) ? 0 : 1;
      const currentB = isCurrentSeason(b) ? 0 : 1;
      if (currentA !== currentB) return currentA - currentB;

      // Ordenar por tipo de equipación (Local -> Visitante -> Tercera)
      const kitA = getKitOrderPriority(a);
      const kitB = getKitOrderPriority(b);
      if (kitA !== kitB) return kitA - kitB;

      return (a.name || "").localeCompare(b.name || "");
    });
  }, [
    products,
    currentSearch,
    currentProductType,
    currentLeague,
    currentTeam,
    currentCategory,
    currentGender,
    currentVersion,
  ]);

  // Cálculo de Paginación Eficiente
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages || 1));

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  // Generador de páginas con puntos suspensivos (...)
  const paginationPages = useMemo(() => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      if (safePage > 3) {
        pages.push("...");
      }
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (safePage < totalPages - 2) {
        pages.push("...");
      }
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  const hasActiveFilters =
    Boolean(currentSearch) ||
    Boolean(currentProductType) ||
    Boolean(currentLeague) ||
    Boolean(currentTeam) ||
    Boolean(currentCategory) ||
    Boolean(currentGender) ||
    Boolean(currentVersion);

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 text-brand-navy"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
            Descubre Distrito Fútbol
          </p>
          <h2 className="text-4xl font-black tracking-tight text-brand-navy">
            Catálogo
          </h2>
        </div>

        <div className="relative flex w-full items-center md:max-w-md">
          <Search className="absolute left-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar equipo, jugador, liga, temporada..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full rounded-full border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-brand-navy focus:ring-1 focus:ring-brand-navy placeholder:text-gray-400 text-brand-navy"
          />
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <button
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3 font-semibold text-brand-navy transition hover:border-brand-navy lg:hidden"
          onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
        >
          <Filter size={18} />
          {isMobileFiltersOpen ? "Ocultar filtros" : "Mostrar filtros"}
        </button>

        <aside
          className={`w-full shrink-0 lg:w-64 ${
            isMobileFiltersOpen ? "block" : "hidden lg:block"
          }`}
        >
          {/* Scroll independiente y fluido para evitar bloqueos */}
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            {/* 1. FILTRO DE TIPO DE PRODUCTO */}
            {availableProductTypes.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                  Tipo de Producto
                </h3>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => updateFilter("product_type", "")}
                    className={`text-left text-sm transition-colors ${
                      currentProductType === ""
                        ? "font-bold text-brand-navy"
                        : "text-gray-500 hover:text-brand-navy"
                    }`}
                  >
                    Todos los productos
                  </button>
                  {availableProductTypes.map((ptype) => (
                    <button
                      key={ptype}
                      onClick={() => updateFilter("product_type", ptype)}
                      className={`text-left text-sm transition-colors ${
                        currentProductType === ptype
                          ? "font-bold text-brand-navy"
                          : "text-gray-500 hover:text-brand-navy"
                      }`}
                    >
                      {ptype}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2. FILTRO DE CATEGORÍAS */}
            {availableCategories.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                  Categoría
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => {
                    const displayCat = cat.replace(/_/g, " ");
                    const formattedCat =
                      displayCat.charAt(0).toUpperCase() +
                      displayCat.slice(1).toLowerCase();

                    return (
                      <button
                        key={cat}
                        onClick={() =>
                          updateFilter(
                            "category",
                            currentCategory === cat ? "" : cat,
                          )
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          currentCategory === cat
                            ? "bg-brand-navy text-white border-brand-navy"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:border-brand-navy"
                        }`}
                      >
                        {formattedCat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. FILTRO DE CORTE / SECCIÓN */}
            <div>
              <h3 className="mb-3 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                Sección
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    updateFilter("gender", currentGender === "man" ? "" : "man")
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    currentGender === "man"
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-brand-navy"
                  }`}
                >
                  Hombre
                </button>
                <button
                  onClick={() =>
                    updateFilter(
                      "gender",
                      currentGender === "woman" ? "" : "woman",
                    )
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    currentGender === "woman"
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-brand-navy"
                  }`}
                >
                  Mujer
                </button>
                <button
                  onClick={() =>
                    updateFilter("gender", currentGender === "kid" ? "" : "kid")
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    currentGender === "kid"
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-brand-navy"
                  }`}
                >
                  Niño
                </button>
              </div>
            </div>

            {/* 4. FILTRO DE VERSIÓN CON POPUP INFORMATIVO */}
            <div className="relative">
              <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-2">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                  Versión
                </h3>
                <button
                  type="button"
                  onClick={() => setShowVersionInfo(!showVersionInfo)}
                  className="text-gray-400 transition-colors hover:text-brand-navy focus:outline-none"
                  title="Diferencias entre versiones"
                >
                  <HelpCircle size={16} />
                </button>
              </div>

              {showVersionInfo && (
                <div className="absolute z-20 left-0 right-0 top-10 rounded-2xl border border-gray-200 bg-white p-4 text-xs text-gray-600 shadow-xl">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-bold text-brand-navy">
                      ¿Qué versión elegir?
                    </p>
                    <button
                      onClick={() => setShowVersionInfo(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <p className="mb-2 leading-relaxed">
                    • <strong>Fan:</strong> Corte holgado estándar, ideal para
                    uso diario y máxima comodidad.
                  </p>
                  <p className="mb-3 leading-relaxed">
                    • <strong>Player:</strong> Corte atlético entallado de alto
                    rendimiento (idéntica a la de los futbolistas en el campo).
                  </p>
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-amber-900 mb-3">
                    💡 <strong>Recomendación:</strong> Para la versión Player,
                    aconsejamos pedir <strong>una talla más</strong> de tu talla
                    habitual.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowVersionInfo(false);
                      setIsSizeGuideOpen(true);
                    }}
                    className="font-semibold text-brand-navy underline transition-colors hover:text-brand-gold-dark"
                  >
                    Ver guía de tallas detallada →
                  </button>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    updateFilter(
                      "version",
                      currentVersion === "Fan" ? "" : "Fan",
                    )
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    currentVersion === "Fan"
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-brand-navy"
                  }`}
                >
                  Fan
                </button>
                <button
                  onClick={() =>
                    updateFilter(
                      "version",
                      currentVersion === "Player" ? "" : "Player",
                    )
                  }
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    currentVersion === "Player"
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-brand-navy"
                  }`}
                >
                  Player
                </button>
              </div>
            </div>

            {/* 5. FILTRO DE COMPETICIONES (DINÁMICO) */}
            {availableLeagues.length > 0 &&
              (() => {
                const sortedLeagues = [...availableLeagues].sort((a, b) => {
                  if (a === "Selecciones") return -1;
                  if (b === "Selecciones") return 1;
                  return a.localeCompare(b);
                });

                return (
                  <div>
                    <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                      Competición
                    </h3>
                    <div className="flex flex-col gap-2 max-h-40 overflow-y-auto">
                      <button
                        onClick={() => updateFilter("league", "")}
                        className={`text-left text-sm transition-colors ${
                          currentLeague === ""
                            ? "font-bold text-brand-navy"
                            : "text-gray-500 hover:text-brand-navy"
                        }`}
                      >
                        Todas las competiciones
                      </button>

                      {sortedLeagues.map((league) => (
                        <button
                          key={league}
                          onClick={() => updateFilter("league", league)}
                          className={`text-left text-sm transition-colors ${
                            currentLeague === league
                              ? "font-bold text-brand-navy"
                              : "text-gray-500 hover:text-brand-navy"
                          }`}
                        >
                          {league}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

            {/* 6. FILTRO DE EQUIPOS (DINÁMICO) */}
            {availableTeams.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                  Equipo
                </h3>
                <div className="flex max-h-48 flex-col gap-2 overflow-y-auto">
                  <button
                    onClick={() => updateFilter("team", "")}
                    className={`text-left text-sm transition-colors ${
                      currentTeam === ""
                        ? "font-bold text-brand-navy"
                        : "text-gray-500 hover:text-brand-navy"
                    }`}
                  >
                    Todos los equipos
                  </button>
                  {availableTeams.map((team) => (
                    <button
                      key={team}
                      onClick={() => updateFilter("team", team)}
                      className={`text-left text-sm transition-colors ${
                        currentTeam === team
                          ? "font-bold text-brand-navy"
                          : "text-gray-500 hover:text-brand-navy"
                      }`}
                    >
                      {team}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
              >
                <X size={16} />
                Limpiar filtros
              </button>
            )}
          </div>
        </aside>

        <div className="flex-1">
          {/* ==================================================== */}
          {/* RESUMEN DE FILTROS APLICADOS (ETIQUETAS / PILLS) */}
          {/* ==================================================== */}
          {hasActiveFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mr-1">
                Filtros activos:
              </span>

              {currentSearch && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Búsqueda: &quot;{currentSearch}&quot;
                  <button
                    onClick={() => {
                      setLocalSearch("");
                      updateFilter("q", "");
                    }}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentProductType && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Tipo: {currentProductType}
                  <button
                    onClick={() => updateFilter("product_type", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentCategory && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Categoría: {currentCategory.replace(/_/g, " ")}
                  <button
                    onClick={() => updateFilter("category", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentGender && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Sección:{" "}
                  {currentGender === "man"
                    ? "Hombre"
                    : currentGender === "woman"
                      ? "Mujer"
                      : "Niño"}
                  <button
                    onClick={() => updateFilter("gender", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentVersion && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Versión: {currentVersion}
                  <button
                    onClick={() => updateFilter("version", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentLeague && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Competición: {currentLeague}
                  <button
                    onClick={() => updateFilter("league", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              {currentTeam && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy border border-brand-navy/10">
                  Equipo: {currentTeam}
                  <button
                    onClick={() => updateFilter("team", "")}
                    className="hover:text-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}

              <button
                onClick={clearFilters}
                className="ml-auto text-xs font-bold text-red-600 hover:underline"
              >
                Borrar todos
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-sm">
              <Search className="mb-4 text-gray-300" size={48} />
              <h3 className="mb-2 text-xl font-bold text-brand-navy">
                Sin resultados en la web
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-500 max-w-md">
                No hemos encontrado ningún producto que coincida con tu búsqueda
                actual.
              </p>

              <div className="mb-6 rounded-2xl bg-gray-50 border border-gray-100 p-5 max-w-lg text-left text-xs sm:text-sm text-gray-600">
                <p className="font-bold text-brand-navy mb-1.5 flex items-center gap-2">
                  <MessageCircle size={18} className="text-brand-navy" />
                  ¿Buscas un modelo o edición especial?
                </p>
                <p className="leading-relaxed">
                  Es muy probable que la tengamos o te la podamos conseguir{" "}
                  <strong>fuera de catálogo</strong>. Escríbenos por cualquiera
                  de nuestras redes o por email con lo que buscas y te ayudamos
                  directamente:
                </p>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-brand-navy-light hover:scale-105"
                >
                  Instagram
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-brand-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-brand-navy-light hover:scale-105"
                >
                  TikTok
                </a>
                <a
                  href={EMAIL_URL}
                  className="rounded-full bg-brand-navy px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-brand-navy-light hover:scale-105 flex items-center gap-1.5"
                >
                  <Mail size={14} /> {CONTACT_EMAIL}
                </a>
                <button
                  onClick={clearFilters}
                  className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Limpiar filtros
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm text-gray-500 font-medium">
                Mostrando{" "}
                <span className="font-bold text-brand-navy">
                  {paginatedProducts.length}
                </span>{" "}
                de{" "}
                <span className="font-bold text-brand-navy">
                  {filteredProducts.length}
                </span>{" "}
                producto{filteredProducts.length !== 1 ? "s" : ""}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* BLOQUE DE PAGINACIÓN INTELIGENTE CON PUNTOS SUSPENSIVOS */}
              {totalPages > 1 && (
                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage === 1}
                      className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white"
                    >
                      <ChevronLeft size={16} /> Anterior
                    </button>

                    <div className="flex items-center gap-1 px-1 sm:px-2">
                      {paginationPages.map((page, index) => {
                        if (page === "...") {
                          return (
                            <span
                              key={`ellipsis-${index}`}
                              className="px-2 text-gray-400 font-bold select-none"
                            >
                              ...
                            </span>
                          );
                        }

                        const pageNum = page as number;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full text-xs sm:text-sm font-bold transition-all ${
                              safePage === pageNum
                                ? "bg-brand-navy text-white shadow-sm"
                                : "bg-white border border-gray-200 text-gray-600 hover:border-brand-navy hover:text-brand-navy"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage === totalPages}
                      className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white"
                    >
                      Siguiente <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </section>
  );
}
