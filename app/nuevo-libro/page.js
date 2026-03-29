// app/nuevo-libro/page.js
import RoleGuard from "@/components/RoleGuard";
import BookForm from "@/components/BookForm";
import { createBookAction } from "@/actions/bookActions";
import BackButton from "@/components/BackButton";

export const metadata = {
  title: "Publicar Obra",
};

export default function NuevoLibroPage() {
  return (
    <main className="max-w-3xl mx-auto p-8 mt-6">
      {/*COLOCAMOS EL GUARDIÁN PROTEGIENDO LA RUTA */}
      <RoleGuard allowedRole="admin" />

      <BackButton/>

      <div className="bg-[#F9F6F0] p-10 md:p-14 rounded-2xl shadow-sm border border-[#e8dcc7]">
        <h1 className="font-serif text-3xl md:text-4xl text-gray-900 mb-8 text-center">
          Comparte tu Obra Técnica
        </h1>
        
        {/* Usamos el formulario en Modo Creación */}
        <BookForm 
          action={createBookAction} 
          textoSubmit="Publicar Obra" 
          textoLoading="Publicando..." 
        />

      </div>
    </main>
  );
}