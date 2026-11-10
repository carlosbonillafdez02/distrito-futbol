"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const now = new Date();
  const targetDate = new Date(now.getFullYear(), 10, 30, 23, 59, 59).getTime();
  const difference = targetDate - now.getTime();

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }
  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollToCatalog = () => {
    const element = document.getElementById("catalogo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="flex min-h-[88vh] items-center justify-center px-6 py-10 bg-brand-navy">
      <div className="max-w-3xl text-center">
        {/* Badge de Black Friday */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-600/20 px-4 py-1.5 text-xs sm:text-sm font-black tracking-[0.2em] text-red-400 uppercase backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
          Black Friday • Ofertas Limitadas
        </div>

        {/* Titular Impactante */}
        <h1 className="mb-5 text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
          <span className="bg-linear-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
            25% DTO
          </span>{" "}
          EN TODO EL CATÁLOGO
        </h1>

        {/* CONTADOR DE MARCHA ATRÁS */}
        <div
          className={`mb-6 flex justify-center gap-2 sm:gap-4 transition-opacity duration-300 ${mounted ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex flex-col items-center rounded-2xl bg-white/10 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md border border-white/10 min-w-15 sm:min-w-18.75">
            <span className="text-2xl sm:text-3xl font-black text-white leading-none">
              {String(timeLeft.days).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mt-1">
              Días
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/10 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md border border-white/10 min-w-15 sm:min-w-18.75">
            <span className="text-2xl sm:text-3xl font-black text-white leading-none">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mt-1">
              Horas
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/10 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md border border-white/10 min-w-15 sm:min-w-18.75">
            <span className="text-2xl sm:text-3xl font-black text-white leading-none">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mt-1">
              Min
            </span>
          </div>

          <div className="flex flex-col items-center rounded-2xl bg-white/10 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md border border-white/10 min-w-15 sm:min-w-18.75">
            <span className="text-2xl sm:text-3xl font-black text-red-400 leading-none animate-pulse">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-300 mt-1">
              Seg
            </span>
          </div>
        </div>

        {/* Copys explicativos */}
        <p className="mb-8 text-base sm:text-lg text-gray-300 max-w-xl mx-auto">
          Llévate tus camisetas de la temporada 2026/27, selecciones y ediciones
          retro con un <strong>25% de descuento directo</strong>.{" "}
          <span className="block mt-1.5 text-xs sm:text-sm text-gray-400">
            (Chándales rebajados al 15% DTO)
          </span>
        </p>

        <div>
          <button
            onClick={scrollToCatalog}
            className="inline-block w-full sm:w-auto rounded-full bg-red-600 px-9 py-4 text-sm sm:text-base font-black tracking-wide text-white transition hover:scale-105 hover:bg-red-700 shadow-xl shadow-red-600/40 uppercase cursor-pointer"
          >
            Aprovechar 25% Descuento
          </button>
        </div>
      </div>
    </section>
  );
}
