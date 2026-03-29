"use server";

import { agregarLibroCarrito, obtenerCarrito, quitarLibroCarrito } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function toggleCartAction(formData) {
  // Extraemos el ID del libro que viene oculto en el formulario
  const libroId = Number(formData.get("libroId"));
  const carrito = await obtenerCarrito();
  
  // Verificamos si ya está en el carrito
  const yaEstaAgregado = carrito.includes(libroId);

  if (yaEstaAgregado) {
    await quitarLibroCarrito(libroId);
  } else {
    await agregarLibroCarrito(libroId);
  }

  // LA MAGIA QUE PIDE EL PROFESOR:
  // Esto le dice a Next.js: "Refresca la UI (el layout y el navbar) para actualizar el contador"
  revalidatePath("/", "layout"); 
}