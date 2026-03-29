// app/error.js
"use client"; // Los error boundaries en Next.js siempre deben ser Client Components

import { useEffect } from "react";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("Error capturado por Next.js:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
      <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">
        ¡Ups! Algo salió mal.
      </h2>
      <p className="font-sans text-gray-600 mb-8 max-w-md">
        Ocurrió un error inesperado al cargar esta página. 
      </p>
      <button
        onClick={() => reset()} // Intenta recargar el componente fallido
        className="px-8 py-3 bg-[#8B4513] text-[#F9F6F0] font-sans font-semibold rounded-full hover:bg-[#70360F] transition-colors shadow-md"
      >
        Reintentar
      </button>
    </div>
  );
}