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
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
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
        <div className="max-h-[75vh] overflow-y-auto p-5 space-y-8">
          {/* SECCIÓN 1: AFICIONADO */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Aficionado - Fan
            </h4>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-navy-900 text-brand-navy uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Talla</th>
                    <th className="px-4 py-3 font-semibold">Largo (cm)</th>
                    <th className="px-4 py-3 font-semibold">Ancho (cm)</th>
                    <th className="px-4 py-3 font-semibold">Altura (cm)</th>
                    <th className="px-4 py-3 font-semibold">Peso (kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">S</td>
                    <td className="px-4 py-2.5">69-71</td>
                    <td className="px-4 py-2.5">53-55</td>
                    <td className="px-4 py-2.5">162-170</td>
                    <td className="px-4 py-2.5">50-62</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">M</td>
                    <td className="px-4 py-2.5">71-73</td>
                    <td className="px-4 py-2.5">55-57</td>
                    <td className="px-4 py-2.5">170-176</td>
                    <td className="px-4 py-2.5">62-78</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">L</td>
                    <td className="px-4 py-2.5">73-75</td>
                    <td className="px-4 py-2.5">57-58</td>
                    <td className="px-4 py-2.5">176-182</td>
                    <td className="px-4 py-2.5">78-83</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">XL</td>
                    <td className="px-4 py-2.5">75-78</td>
                    <td className="px-4 py-2.5">58-60</td>
                    <td className="px-4 py-2.5">182-190</td>
                    <td className="px-4 py-2.5">83-90</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">2XL</td>
                    <td className="px-4 py-2.5">78-81</td>
                    <td className="px-4 py-2.5">60-62</td>
                    <td className="px-4 py-2.5">190-195</td>
                    <td className="px-4 py-2.5">90-97</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">3XL</td>
                    <td className="px-4 py-2.5">81-83</td>
                    <td className="px-4 py-2.5">62-64</td>
                    <td className="px-4 py-2.5">192-197</td>
                    <td className="px-4 py-2.5">97-104</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">4XL</td>
                    <td className="px-4 py-2.5">83-85</td>
                    <td className="px-4 py-2.5">64-65</td>
                    <td className="px-4 py-2.5">197-200</td>
                    <td className="px-4 py-2.5">104-110</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECCIÓN 2: JUGADOR */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Jugador - Player
            </h4>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-navy-900 text-brand-navy uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Talla</th>
                    <th className="px-4 py-3 font-semibold">Largo (cm)</th>
                    <th className="px-4 py-3 font-semibold">Ancho (cm)</th>
                    <th className="px-4 py-3 font-semibold">Altura (cm)</th>
                    <th className="px-4 py-3 font-semibold">Peso (kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">S</td>
                    <td className="px-4 py-2.5">67-69</td>
                    <td className="px-4 py-2.5">49-51</td>
                    <td className="px-4 py-2.5">162-170</td>
                    <td className="px-4 py-2.5">50-62</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">M</td>
                    <td className="px-4 py-2.5">69-71</td>
                    <td className="px-4 py-2.5">51-53</td>
                    <td className="px-4 py-2.5">170-176</td>
                    <td className="px-4 py-2.5">62-75</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">L</td>
                    <td className="px-4 py-2.5">71-73</td>
                    <td className="px-4 py-2.5">53-55</td>
                    <td className="px-4 py-2.5">175-180</td>
                    <td className="px-4 py-2.5">75-80</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">XL</td>
                    <td className="px-4 py-2.5">73-76</td>
                    <td className="px-4 py-2.5">55-57</td>
                    <td className="px-4 py-2.5">180-185</td>
                    <td className="px-4 py-2.5">80-85</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">2XL</td>
                    <td className="px-4 py-2.5">76-78</td>
                    <td className="px-4 py-2.5">57-60</td>
                    <td className="px-4 py-2.5">185-190</td>
                    <td className="px-4 py-2.5">85-90</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">3XL</td>
                    <td className="px-4 py-2.5">78-79</td>
                    <td className="px-4 py-2.5">60-63</td>
                    <td className="px-4 py-2.5">190-195</td>
                    <td className="px-4 py-2.5">90-95</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECCIÓN 3: MUJER */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Mujer - Femenino
            </h4>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-navy-900 text-brand-navy uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Talla</th>
                    <th className="px-4 py-3 font-semibold">Largo (cm)</th>
                    <th className="px-4 py-3 font-semibold">Ancho (cm)</th>
                    <th className="px-4 py-3 font-semibold">Altura (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">S</td>
                    <td className="px-4 py-2.5">61-63</td>
                    <td className="px-4 py-2.5">40-41</td>
                    <td className="px-4 py-2.5">150-160</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">M</td>
                    <td className="px-4 py-2.5">63-66</td>
                    <td className="px-4 py-2.5">41-44</td>
                    <td className="px-4 py-2.5">160-165</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">L</td>
                    <td className="px-4 py-2.5">66-69</td>
                    <td className="px-4 py-2.5">44-47</td>
                    <td className="px-4 py-2.5">165-170</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">XL</td>
                    <td className="px-4 py-2.5">69-71</td>
                    <td className="px-4 py-2.5">47-50</td>
                    <td className="px-4 py-2.5">170-175</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* SECCIÓN 4: NIÑOS */}
          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Niños - Kids
            </h4>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-left text-xs whitespace-nowrap">
                <thead className="bg-navy-900 text-brand-navy uppercase">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Talla</th>
                    <th className="px-4 py-3 font-semibold">Edad aprox.</th>
                    <th className="px-4 py-3 font-semibold">Altura (cm)</th>
                    <th className="px-4 py-3 font-semibold">Largo (cm)</th>
                    <th className="px-4 py-3 font-semibold">Pecho (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">16 (XXS)</td>
                    <td className="px-4 py-2.5">2-4 años</td>
                    <td className="px-4 py-2.5">90 - 105</td>
                    <td className="px-4 py-2.5">44</td>
                    <td className="px-4 py-2.5">35</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">18 (XS)</td>
                    <td className="px-4 py-2.5">4-5 años</td>
                    <td className="px-4 py-2.5">105 - 115</td>
                    <td className="px-4 py-2.5">47</td>
                    <td className="px-4 py-2.5">37</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">20 (S)</td>
                    <td className="px-4 py-2.5">5-6 años</td>
                    <td className="px-4 py-2.5">115 - 125</td>
                    <td className="px-4 py-2.5">50</td>
                    <td className="px-4 py-2.5">39</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">22 (M)</td>
                    <td className="px-4 py-2.5">7-8 años</td>
                    <td className="px-4 py-2.5">125 - 135</td>
                    <td className="px-4 py-2.5">53</td>
                    <td className="px-4 py-2.5">41</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">24 (L)</td>
                    <td className="px-4 py-2.5">8-9 años</td>
                    <td className="px-4 py-2.5">135 - 145</td>
                    <td className="px-4 py-2.5">56</td>
                    <td className="px-4 py-2.5">43</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2.5 font-medium">26 (XL)</td>
                    <td className="px-4 py-2.5">10-11 años</td>
                    <td className="px-4 py-2.5">145 - 155</td>
                    <td className="px-4 py-2.5">59</td>
                    <td className="px-4 py-2.5">45</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 font-medium">28 (XXL)</td>
                    <td className="px-4 py-2.5">12-13 años</td>
                    <td className="px-4 py-2.5">155 - 165</td>
                    <td className="px-4 py-2.5">62</td>
                    <td className="px-4 py-2.5">47</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Notas finales */}
            <div className="mt-4 space-y-2">
              <p className="text-[11px] text-gray-500 bg-gray-50 p-3 rounded-lg">
                * Las tallas de{" "}
                <span className="font-semibold text-black">niño</span> incluyen
                la equipación completa (camiseta y pantalón) y suponen un
                incremento de {PRICING_ADDONS.KIDS_FULL_KIT}€.
              </p>
              <p className="text-[11px] text-gray-400 italic">
                Nota: Medidas tomadas manualmente, margen de error 1-2 cm. El
                ajuste puede variar según el corte.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
