"use server";

import { agregarNuevoLibroDb, editarLibroDb, eliminarLibroDb } from "@/lib/data";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Ahora recibe "prevState" (estado previo) y "formData"
export async function createBookAction(prevState, formData) {

  if (!process.env.API_KEY_AWS_BUCKET) throw new Error("API_KEY_AWS_BUCKET was not set");


  //Llamamos al módulo de validación
  const { errors, data, isValid } = validateBookData(formData);
  // Si no es válido, devolvemos el objeto de errores y los datos para el form
  if (!isValid) return { errors, data };

  try {
    const nuevoId = Date.now();
    const baseSlug = data.titulo.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
    const slugUnico = `${baseSlug}-${nuevoId.toString().slice(-5)}`;

    const nuevoLibro = {
      id: nuevoId,
      slug: slugUnico,
      ...data
    };

    // Llamada a DB simulada con Token de seguridad
    await agregarNuevoLibroDb(nuevoLibro, process.env.API_KEY_BACKEND);

  } catch (error) {
    console.error("[createBookAction] Error:", error);
    return { 
      errors: { global: "No se pudo conectar con el servidor de base de datos." }, 
      data 
    };
  }

  revalidatePath("/");
  redirect("/");
}

export async function deleteBookAction(formData) {
  const id = Number(formData.get("id"));
  const shouldRedirect = formData.get("redirectToHome") === "true"; 
  
  try {
    await eliminarLibroDb(id, process.env.API_KEY_BACKEND);
  } catch (error) {
    console.error("[deleteBookAction] Error:", error);
    // En eliminar no devolvemos estado al form, solo lo atrapamos
  }
  // Refrescamos el inicio para que el libro desaparezca visualmente y layout para que la caché del carrito se limpie
  revalidatePath("/", "layout"); 
  if (shouldRedirect) redirect("/");
}

export async function editBookAction(prevState, formData) {
  if (!process.env.API_KEY_AWS_BUCKET) throw new Error("API_KEY_AWS_BUCKET was not set");

  const id = Number(formData.get("id"));
  const slugOriginal = formData.get("slugOriginal");
  
  const { errors, data, isValid } = validateBookData(formData);
  if (!isValid) return { errors, data };

  try {
    await editarLibroDb(id, { ...data }, process.env.API_KEY_BACKEND);
  } catch (error) {
    console.error("[editBookAction] Error:", error);
    return { 
      errors: { global: "Error al actualizar los datos en el servidor." }, 
      data 
    };
  }

  // Refrescamos el catálogo Y la página de detalles del libro
  revalidatePath("/");
  revalidatePath(`/libros/${slugOriginal}`);
  redirect("/");
}

// --- Función de soporte ---

function validateBookData(formData) {
  // 1. Extracción y Limpieza
  const titulo = formData.get("titulo")?.toString().trim() || "";
  const autor = formData.get("autor")?.toString().trim() || "";
  const sinopsis = formData.get("sinopsis")?.toString().trim() || "";
  const imagen = formData.get("imagen")?.toString().trim() || "";
  const precioRaw = formData.get("precio");
  const precio = parseFloat(precioRaw);

  // 2. Validación
  const errors = {};
  if (!titulo) errors.titulo = "El título es obligatorio.";
  if (!autor) errors.autor = "El autor es obligatorio.";
  if (!sinopsis) errors.sinopsis = "La sinopsis es obligatoria.";
  if (!imagen) errors.imagen = "URL de imagen no válida.";
  if (isNaN(precio) || precio < 0) errors.precio = "El precio debe ser mayor o igual a 0.";

  // 3. Resultado
  return {
    errors,
    // Devolvemos los datos ya procesados (precio como número para la DB)
    data: { titulo, autor, sinopsis, precio, imagen }, 
    isValid: Object.keys(errors).length === 0
  };
}