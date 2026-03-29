// app/editar-libro/[slug]/page.js
import { obtenerLibroPorSlug } from "@/lib/data";
import { notFound } from "next/navigation";
import RoleGuard from "@/components/RoleGuard";
import BookForm from "@/components/BookForm";
import { editBookAction } from "@/actions/bookActions";
import BackButton from "@/components/BackButton";

export const metadata = {
  title: "Editar Obra",
};

export default async function EditarLibroPage({ params }) {
  const { slug } = await params;
  const libro = await obtenerLibroPorSlug(slug);

  if (!libro) notFound();

  return (
    <main className="max-w-3xl mx-auto p-8 mt-6">
      {/* Protegemos la ruta para que solo entre el Admin */}
      <RoleGuard allowedRole="admin" />

      <BackButton/>

      <div className="bg-[#F9F6F0] p-10 md:p-14 rounded-2xl shadow-sm border border-[#e8dcc7]">
        <h1 className="font-serif text-3xl md:text-4xl text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
          <span>✏️</span> Editar Obra
        </h1>
        
        {/* Usamos el formulario en Modo Edición */}
        <BookForm 
          action={editBookAction} 
          libro={libro} 
          textoSubmit="Guardar Cambios" 
          textoLoading="Guardando..." 
        />

      </div>
    </main>
  );
}