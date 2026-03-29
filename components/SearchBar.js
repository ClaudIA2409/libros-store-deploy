// components/SearchBar.js
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Usamos useState como pedía la diapositiva inicial
  // Si ya hay una búsqueda en la URL, la ponemos como valor inicial
  const [term, setTerm] = useState(searchParams.get("q") || "");

  const handleSearch = (e) => {
    e.preventDefault();
    if (term.trim()) {
      // Si escribió algo, lo mandamos a la URL
      router.push(`/?q=${term}`);
    } else {
      // Si está vacío, limpiamos la búsqueda
      router.push(`/`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="mb-10 flex max-w-xl mx-auto bg-white rounded-full shadow-sm border border-amber-300 focus-within:border-[#8B4513] focus-within:ring-1 focus-within:ring-[#8B4513] overflow-hidden transition-all">
      <input
        type="text"
        placeholder="Buscar libro por título o autor..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        className="w-full p-4 outline-none font-sans bg-transparent"
      />
      <button 
        type="submit" 
        className="bg-[#8B4513] text-[#F9F6F0] px-8 font-sans font-bold hover:bg-[#70360F] transition-colors"
      >
        Buscar
      </button>
    </form>
  );
}