"use client";

import { useFormStatus } from "react-dom";

// Ahora recibe props (parámetros) para saber qué texto mostrar
export default function SubmitButton({ textoNormal, textoCargando ,esPeligro}) {
  const { pending } = useFormStatus();
  // Si esPeligro es true (ya está en el carrito), usamos un fondo gris oscuro.
  // Si no, usamos el marrón original.
  const colorFondo = esPeligro ? "bg-slate-700 hover:bg-slate-800" : "bg-[#8B4513] hover:bg-[#70360F]";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full md:w-auto px-10 py-3 text-[#F9F6F0] font-sans font-semibold rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-all duration-200 shadow-md flex justify-center items-center gap-2 ${colorFondo}`}
    >
      {/* Muestra el texto dinámicamente según lo que le pasemos */}
      {pending ? textoCargando : textoNormal}
    </button>
  );
}