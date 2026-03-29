// components/BookForm.js
"use client";

import { useActionState } from "react";
import SubmitButton from "./SubmitButton";
import FormInput from "./FormInput"; // IMPORTAMOS NUESTRO NUEVO COMPONENTE
import Link from "next/link";

export default function BookForm({ action, libro, textoSubmit, textoLoading }) {
  const isEditing = !!libro;
  const initialState = { errors: {}, data: libro || {} };
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-6 max-w-xl mx-auto">
      
      {isEditing && (
        <>
          <input type="hidden" name="id" value={libro.id} />
          <input type="hidden" name="slugOriginal" value={libro.slug} />
        </>
      )}

      <FormInput 
        label="Título de la Obra" 
        name="titulo" 
        defaultValue={state.data?.titulo || ""} 
        error={state.errors?.titulo} 
      />

      <FormInput 
        label="Autor/a" 
        name="autor" 
        defaultValue={state.data?.autor || ""} 
        error={state.errors?.autor} 
      />

      <FormInput 
        label="Precio ($)" 
        name="precio" 
        type="number" 
        step="0.01" 
        min="0"
        defaultValue={state.data?.precio || ""} 
        error={state.errors?.precio} 
      />

      <FormInput 
        label="URL de la Portada" 
        name="imagen" 
        type="url" 
        placeholder="https://..."
        defaultValue={state.data?.imagen || ""} 
        error={state.errors?.imagen} 
      />

      <FormInput 
        label="Sinopsis Técnica" 
        name="sinopsis" 
        isTextArea={true}
        defaultValue={state.data?.sinopsis || ""} 
        error={state.errors?.sinopsis} 
      />

      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
        {isEditing && (
          <Link href="/" className="px-10 py-3 text-gray-600 bg-gray-200 hover:bg-gray-300 font-semibold rounded-full text-center transition-colors active:scale-95">
            Cancelar
          </Link>
        )}
        <SubmitButton textoNormal={textoSubmit} textoCargando={textoLoading} esPeligro={false} />
      </div>
    </form>
  );
}