// components/UserControls.js
"use client";

import { useUser } from "@/hooks/useUser";
import Link from "next/link";

export default function UserControls({ cantidadCarrito }) {
  const { usuario, cambiarRol } = useUser();

  return (
    <div className="flex items-center gap-6">
      {/* Selector de roles siempre visible */}
      <RoleSelector rolActual={usuario.rol} onCambiarRol={cambiarRol} />

      {/* Renderizado condicional */}
      {usuario.rol === "admin" && <AdminLink />}
      {usuario.rol === "lector" && <CartLink cantidad={cantidadCarrito} />}      
    </div>
  );
}

// --- SUB-COMPONENTES ---

function RoleSelector({ rolActual, onCambiarRol }) {
  return (
    <select 
      value={rolActual}
      onChange={(e) => onCambiarRol(e.target.value)}
      className="bg-[#70360F] text-amber-50 text-sm rounded-md px-2 py-1 outline-none cursor-pointer border border-[#8B4513]"
    >
      <option value="lector">👤 Modo Lector</option>
      <option value="admin">👑 Modo Admin</option>
    </select>
  );
}

function AdminLink() {
  return (
    <Link href="/nuevo-libro" className="hover:text-amber-200 transition-colors text-sm font-semibold flex items-center gap-1">
      <span>+ Publicar Obra</span>
    </Link>
  );
}

function CartLink({ cantidad }) {
  return (
    <Link href="/carrito" className="hover:text-amber-200 transition-colors flex items-center gap-1 active:scale-90 cursor-pointer">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
      <span className="text-sm font-semibold">{cantidad}</span>
    </Link>
  );
}