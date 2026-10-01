"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { PRICING_ADDONS } from "@/lib/constants";

type SizeGuideModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SizeGuideModal({
  isOpen,
  onClose,
}: SizeGuideModalProps) {
  // Bloquear el scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header del modal */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h3 className="text-lg font-bold text-gray-900">Guía de Tallas</h3>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-black transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="max-h-[70vh] overflow-y-auto p-5">
          <div className="mb-6">
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Adultos
            </h4>
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                  <tr>
                    <th className="px-4 py-3">Talla</th>
                    <th className="px-4 py-3">Pecho (cm)</th>
                    <th className="px-4 py-3">Largo (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">S</td>
                    <td className="px-4 py-3">100</td>
                    <td className="px-4 py-3">69</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">M</td>
                    <td className="px-4 py-3">105</td>
                    <td className="px-4 py-3">73</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">L</td>
                    <td className="px-4 py-3">110</td>
                    <td className="px-4 py-3">76</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">XL</td>
                    <td className="px-4 py-3">115</td>
                    <td className="px-4 py-3">79</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">XXL</td>
                    <td className="px-4 py-3">120</td>
                    <td className="px-4 py-3">82</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              * Las versiones{" "}
              <span className="font-semibold text-black">Player</span> quedan
              más ajustadas. Recomendamos pedir una talla más si no quieres que
              te quede ceñida.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Niños
            </h4>
            <div className="overflow-hidden rounded-xl border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-600">
                  <tr>
                    <th className="px-4 py-3">Talla</th>
                    <th className="px-4 py-3">Edad aprox.</th>
                    <th className="px-4 py-3">Altura (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">16</td>
                    <td className="px-4 py-3">3-4 años</td>
                    <td className="px-4 py-3">90 - 105</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">18</td>
                    <td className="px-4 py-3">4-5 años</td>
                    <td className="px-4 py-3">105 - 115</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">20</td>
                    <td className="px-4 py-3">5-6 años</td>
                    <td className="px-4 py-3">115 - 125</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">22</td>
                    <td className="px-4 py-3">7-8 años</td>
                    <td className="px-4 py-3">125 - 135</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">24</td>
                    <td className="px-4 py-3">8-9 años</td>
                    <td className="px-4 py-3">135 - 145</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">26</td>
                    <td className="px-4 py-3">10-11 años</td>
                    <td className="px-4 py-3">145 - 155</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">28</td>
                    <td className="px-4 py-3">12-13 años</td>
                    <td className="px-4 py-3">155 - 165</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* NUEVO AVISO PARA NIÑOS */}
            <p className="mt-2 text-xs text-gray-500">
              * Las tallas de{" "}
              <span className="font-semibold text-black">niño</span> incluyen la
              equipación completa (camiseta y pantalón) y suponen un incremento
              de {PRICING_ADDONS.KIDS_FULL_KIT}€.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
