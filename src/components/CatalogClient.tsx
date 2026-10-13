"use client";

import {
  useMemo,
  useState,
  useEffect,
  useCallback,
  startTransition,
} from "react";
import { useRouter, usePathname } from "next/navigation";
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
import { EMAIL_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

type Props = {
  products: Product[];
  searchParams: {
    q?: string;
    league?: string;
    team?: string;
    category?: string;
    version?: string;
    gender?: string;
    isWomen?: string;
    page?: string;
  };
};

const ITEMS_PER_PAGE = 12;

export default function CatalogClient({ products, searchParams }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  // Estados locales para modales y popovers
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [showVersionInfo, setShowVersionInfo] = useState(false);

  // 1. Leer el estado actual directamente desde las props del servidor (Cero bugs de hidratación)
  const currentSearch = searchParams.q || "";
  const currentLeague = searchParams.league || "";
  const currentTeam = searchParams.team || "";
  const currentCategory = searchParams.category || "";
  const currentVersion = searchParams.version || "";
  const currentPage = Math.max(1, parseInt(searchParams.page || "1", 10));

  // Soporte para gender y compatibilidad con isWomen
  const rawGender = searchParams.gender || "";
  const legacyIsWomen = searchParams.isWomen === "true";
  const currentGender = rawGender || (legacyIsWomen ? "woman" : "");

  // 2. Funciones para actualizar/limpiar filtros con router.push seguro
  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams();

      if (currentSearch) params.set("q", currentSearch);
      if (currentLeague) params.set("league", currentLeague);
      if (currentTeam) params.set("team", currentTeam);
      if (currentCategory) params.set("category", currentCategory);
      if (currentVersion) params.set("version", currentVersion);
      if (currentGender) params.set("gender", currentGender);
      if (currentPage > 1) params.set("page", currentPage.toString());

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      if (key === "gender") {
        params.delete("isWomen");
      }

      if (key === "league") {
        params.delete("team");
      }

      if (key !== "page") {
        params.delete("page");
      }

      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [
      pathname,
      router,
      currentSearch,
      currentLeague,
      currentTeam,
      currentCategory,
      currentVersion,
      currentGender,
      currentPage,
    ],
  );

  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  }, [pathname, router]);

  const handlePageChange = (newPage: number) => {
    updateFilter("page", newPage === 1 ? "" : newPage.toString());
    const catalogSection = document.getElementById("catalogo");
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 3. Estado local del input de búsqueda sincronizado
  const [localSearch, setLocalSearch] = useState(currentSearch);
  const [prevSearch, setPrevSearch] = useState(currentSearch);

  if (currentSearch !== prevSearch) {
    setPrevSearch(currentSearch);
    setLocalSearch(currentSearch);
  }

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // 4. Debounce seguro para la barra de búsqueda
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== currentSearch) {
        updateFilter("q", localSearch);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearch, currentSearch, updateFilter]);

  // ==========================================
  // LÓGICA DE FILTRADO Y EXTRACCIÓN
  // ==========================================
  const availableLeagues = useMemo(() => {
    const leagues = products.map((p) => p.league).filter(Boolean) as string[];
    return Array.from(new Set(leagues)).sort();
  }, [products]);

  const availableTeams = useMemo(() => {
    const filteredByLeague = currentLeague
      ? products.filter((p) => p.league === currentLeague)
      : products;

    const teams = filteredByLeague
      .map((p) => p.team)
      .filter(Boolean) as string[];
    return Array.from(new Set(teams)).sort();
  }, [products, currentLeague]);

  const availableCategories = useMemo(() => {
    const categories = products
      .map((p) => p.category)
      .filter(Boolean) as string[];
    return Array.from(new Set(categories)).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        currentSearch === "" ||
        p.name?.toLowerCase().includes(currentSearch.toLowerCase()) ||
        p.team?.toLowerCase().includes(currentSearch.toLowerCase()) ||
        (p.tags &&
          p.tags.some((tag: string) =>
            tag.toLowerCase().includes(currentSearch.toLowerCase()),
          ));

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
        matchLeague &&
        matchTeam &&
        matchCategory &&
        matchGender &&
        matchVersion
      );
    });
  }, [
    products,
    currentSearch,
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

  const hasActiveFilters =
    currentSearch ||
    currentLeague ||
    currentTeam ||
    currentCategory ||
    currentGender ||
    currentVersion;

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
          <div className="sticky top-24 space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            {/* 1. FILTRO DE CATEGORÍAS */}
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

            {/* 2. FILTRO DE CORTE / SECCIÓN */}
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

            {/* 3. FILTRO DE VERSIÓN CON POPUP INFORMATIVO */}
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

            {/* 4. FILTRO DE COMPETICIONES */}
            {availableLeagues.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-brand-navy">
                  Competición
                </h3>
                <div className="flex flex-col gap-2">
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
                  {availableLeagues.map((league) => (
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
            )}

            {/* 5. FILTRO DE EQUIPOS */}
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
          {filteredProducts.length === 0 ? (
            <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-8 sm:p-12 text-center shadow-sm">
              <Search className="mb-4 text-gray-300" size={48} />
              <h3 className="mb-2 text-xl font-bold text-brand-navy">
                Sin resultados en la web
              </h3>
              <p className="mb-4 text-sm sm:text-base text-gray-500 max-w-md">
                No hemos encontrado ninguna camiseta que coincida con tu
                búsqueda actual.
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
                  <Mail size={14} /> Correo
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

              {/* BLOQUE DE PAGINACIÓN */}
              {totalPages > 1 && (
                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage === 1}
                      className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white"
                    >
                      <ChevronLeft size={16} /> Anterior
                    </button>

                    <div className="flex items-center gap-1 px-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`h-9 w-9 rounded-full text-xs sm:text-sm font-bold transition-all ${
                              safePage === page
                                ? "bg-brand-navy text-white shadow-sm"
                                : "bg-white border border-gray-200 text-gray-600 hover:border-brand-navy hover:text-brand-navy"
                            }`}
                          >
                            {page}
                          </button>
                        ),
                      )}
                    </div>

                    <button
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage === totalPages}
                      className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50 disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white"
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
