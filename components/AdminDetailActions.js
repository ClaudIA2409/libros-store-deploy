// components/AdminDetailActions.js
"use client";

import Link from "next/link";
import { deleteBookAction } from "@/actions/bookActions";
import { useFormStatus } from "react-dom";
import { useUser } from "@/hooks/useUser";

export default function AdminDetailActions({ libroId, slug }) {
  const { usuario } = useUser(); // OBTENEMOS EL USUARIO

  // Si no es admin, este componente se vuelve invisible
  if (usuario.rol !== "admin") return null;
  return (
    // Usamos md:flex-row para que en PC se pongan uno al lado del otro,
    // tal como se comporta el w-full md:w-auto del SubmitButton
    <div className="flex flex-col md:flex-row gap-4 mt-8 w-full md:w-auto">
      {/* Botón de Editar */}
      <Link
        href={`/editar-libro/${slug}`}
        className="w-full md:w-auto px-10 py-3 text-[#F9F6F0] font-sans font-semibold rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-all duration-200 shadow-md flex justify-center items-center gap-2 bg-[#8B4513] hover:bg-[#70360F]"
      >
        ✏️ Editar Obra
      </Link>

      {/* Formulario para Eliminar */}
      <form action={deleteBookAction} className="w-full md:w-auto flex">
        <input type="hidden" name="id" value={libroId} />
        <input type="hidden" name="redirectToHome" value="true" />
        <DeleteDetailButton />
      </form>
    </div>
  );
}

// Sub-componente para el estado de carga
function DeleteDetailButton() {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="w-full md:w-auto px-10 py-3 bg-red-50 text-red-600 font-sans font-semibold rounded-full hover:bg-red-600 hover:text-white hover:border-red-600 active:scale-95 transition-all duration-200 shadow-md flex justify-center items-center gap-2 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
    >
      {pending ? "⏳ Eliminando..." : "🗑️ Eliminar Obra"}
    </button>
  );
}
