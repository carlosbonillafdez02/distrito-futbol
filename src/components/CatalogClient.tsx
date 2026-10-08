"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";
import { Search, X, Filter } from "lucide-react";

type Props = {
  products: Product[];
};

export default function CatalogClient({ products }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Leer el estado actual desde la URL
  const currentSearch = searchParams.get("q") || "";
  const currentLeague = searchParams.get("league") || "";
  const currentTeam = searchParams.get("team") || "";
  const currentCategory = searchParams.get("category") || "";

  // 2. DECLARAR LAS FUNCIONES PRIMERO (Soluciona el error de "accessed before declared")
  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      if (key === "league") {
        params.delete("team");
      }

      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const clearFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  // 3. ESTADOS LOCALES
  const [localSearch, setLocalSearch] = useState(currentSearch);
  const [lastUrlSearch, setLastUrlSearch] = useState(currentSearch);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // 4. SINCRONIZAR ESTADO SIN USEEFFECT (Soluciona el error "set-state-in-effect")
  if (currentSearch !== lastUrlSearch) {
    setLocalSearch(currentSearch);
    setLastUrlSearch(currentSearch);
  }

  // 5. EFECTO DEBOUNCE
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

      return matchSearch && matchLeague && matchTeam && matchCategory;
    });
  }, [products, currentSearch, currentLeague, currentTeam, currentCategory]);

  const hasActiveFilters =
    currentSearch || currentLeague || currentTeam || currentCategory;

  return (
    <section
      id="catalogo"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
            Descubre Distrito Fútbol
          </p>
          <h2 className="text-4xl font-black tracking-tight text-gray-900">
            Catálogo
          </h2>
        </div>

        <div className="relative flex w-full items-center md:max-w-md">
          <Search className="absolute left-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por equipo, jugador, artista, tag..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full rounded-full border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <button
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white py-3 font-medium lg:hidden"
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
            {/* 1. FILTRO DE CATEGORÍAS PASADO ARRIBA */}
            {availableCategories.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-black">
                  Categoría
                </h3>
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => {
                    // Limpiamos los guiones bajos
                    const displayCat = cat.replace(/_/g, " ");
                    // Capitalizamos SOLO la primera letra de la frase (Evita el bug de EdicióN)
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
                        className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                          currentCategory === cat
                            ? "bg-black text-white border-black"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:border-black"
                        }`}
                      >
                        {formattedCat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. FILTRO DE COMPETICIONES */}
            {availableLeagues.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-black">
                  Competición
                </h3>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => updateFilter("league", "")}
                    className={`text-left text-sm transition-colors ${currentLeague === "" ? "font-bold text-black" : "text-gray-500 hover:text-black"}`}
                  >
                    Todas las competiciones
                  </button>
                  {availableLeagues.map((league) => (
                    <button
                      key={league}
                      onClick={() => updateFilter("league", league)}
                      className={`text-left text-sm transition-colors ${currentLeague === league ? "font-bold text-black" : "text-gray-500 hover:text-black"}`}
                    >
                      {league}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 3. FILTRO DE EQUIPOS */}
            {availableTeams.length > 0 && (
              <div>
                <h3 className="mb-4 border-b border-gray-200 pb-2 text-sm font-extrabold uppercase tracking-widest text-black">
                  Equipo
                </h3>
                <div className="flex max-h-48 flex-col gap-2 overflow-y-auto">
                  <button
                    onClick={() => updateFilter("team", "")}
                    className={`text-left text-sm transition-colors ${currentTeam === "" ? "font-bold text-black" : "text-gray-500 hover:text-black"}`}
                  >
                    Todos los equipos
                  </button>
                  {availableTeams.map((team) => (
                    <button
                      key={team}
                      onClick={() => updateFilter("team", team)}
                      className={`text-left text-sm transition-colors ${currentTeam === team ? "font-bold text-black" : "text-gray-500 hover:text-black"}`}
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
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
              >
                <X size={16} />
                Limpiar filtros
              </button>
            )}
          </div>
        </aside>

        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <Search className="mb-4 text-gray-300" size={48} />
              <h3 className="mb-2 text-xl font-bold text-gray-900">
                Sin resultados
              </h3>
              <p className="mb-6 text-gray-500">
                No hemos encontrado camisetas que coincidan con tu búsqueda.
              </p>
              <button
                onClick={clearFilters}
                className="rounded-full bg-black px-6 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm text-gray-500">
                Mostrando{" "}
                <span className="font-bold text-black">
                  {filteredProducts.length}
                </span>{" "}
                productos
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
