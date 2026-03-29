// components/AdminBookControls.js
"use client";

import { useState, useRef, useEffect } from "react";
import { useUser } from "@/hooks/useUser";
import { deleteBookAction } from "@/actions/bookActions";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { useClickOutside } from "@/hooks/useClickOutside";


export default function AdminBookControls({ libroId, slug }) {
  const { usuario } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null); // Referencia para saber dónde está el menú en la pantalla
  
  useClickOutside(menuRef, () => setIsOpen(false));

  if (usuario.rol !== "admin") return null;

  // Evita que al hacer clic en los 3 puntos te mande a la página del libro
  const toggleMenu = (e) => {
    e.preventDefault();
    setIsOpen(!isOpen);
  };

  // Función extra: Copiar enlace al portapapeles
  const handleShare = (e) => {
    e.preventDefault();
    const url = `${window.location.origin}/libros/${slug}`;
    navigator.clipboard.writeText(url);
    alert("¡Enlace copiado al portapapeles!");
    setIsOpen(false); // Cierra el menú tras copiar
  };

  return (
    <div className="absolute top-3 right-3 z-20" ref={menuRef}>
      <MenuButton onClick={toggleMenu} />
      {isOpen && (
        <DropdownMenu 
          slug={slug} 
          libroId={libroId} 
          onShare={handleShare} 
        />
      )}
    </div>
  );
}

// --- SUB-COMPONENTES ---

// El botón de los 3 puntos
function MenuButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm border border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B4513]"
      title="Opciones"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
      </svg>
    </button>
  );
}

function DropdownMenu({ slug, libroId, onShare }) {
  return (
    <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col origin-top-right animate-in fade-in zoom-in duration-200">
      <Link href={`/editar-libro/${slug}`} className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 font-medium">
        ✏️ Editar
      </Link>
      <button onClick={onShare} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 font-medium cursor-pointer">
        🔗 Compartir
      </button>
      <div className="h-[1px] bg-gray-100 w-full" />
      <form action={deleteBookAction}>
        <input type="hidden" name="id" value={libroId} />
        <DeleteMenuItem />
      </form>
    </div>
  );
}

// Sub-componente para el botón eliminar (necesita estar separado por el useFormStatus)
function DeleteMenuItem() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      type="submit"
      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
    >
      {pending ? "⏳ Eliminando..." : "🗑️ Eliminar"}
    </button>
  );
}