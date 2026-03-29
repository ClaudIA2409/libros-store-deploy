"use client";

import { useUser } from "@/hooks/useUser";
import SubmitButton from "./SubmitButton";
import { toggleCartAction } from "@/actions/cartActions";

export default function AddToCartForm({ libroId , yaEnCarrito}) {
  const { usuario } = useUser(); // LEEMOS EL ROL
  // Si es administrador, no mostramos el botón de comprar
  if (usuario.rol === "admin") {
    // return (
    //   <div className="mt-8 p-4 bg-amber-50 text-amber-800 rounded-md border border-amber-200 text-sm text-center">
    //     Los administradores no pueden realizar compras.
    //   </div>
    // );
    return null;
  }
  return (
    <form action={toggleCartAction} className="mt-8">
      <input type="hidden" name="libroId" value={libroId} />
      
      {/* Le pasamos los textos específicos para el carrito */}
      <SubmitButton 
        textoNormal={yaEnCarrito ? "Quitar del Carrito" : "Agregar al Carrito"} 
        textoCargando={yaEnCarrito ? "Quitando..." : "Agregando..."} 
        // Le mandamos una pista al botón para que cambie de color
        esPeligro={yaEnCarrito}
      />
    </form>
  );
}