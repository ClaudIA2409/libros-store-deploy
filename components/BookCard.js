// components/BookCard.js
import Link from "next/link";
import Image from "next/image";
import AdminBookControls from "./AdminBookControls";

export default function BookCard({ libro }) {
  return (
    // Movimos el hover:-translate-y-2 al contenedor padre. 
    // Ahora TODO (los 3 puntos y la tarjeta) se levanta como un solo bloque.
    <div className="relative group outline-none h-full transition-all duration-300 ease-in-out hover:-translate-y-2">
      
      {/* Nuestro nuevo menú desplegable flotando encima de todo */}
      <AdminBookControls libroId={libro.id} slug={libro.slug} />

      {/* El enlace de la tarjeta */}
      <Link href={`/libros/${libro.slug}`} className="block h-full">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center h-full transition-all duration-300 group-hover:shadow-xl group-focus-visible:ring-4 ring-[#8B4513] group-active:scale-95">
          <BookImage src={libro.imagen} alt={libro.titulo} isPriority={libro.id <= 3} />
          
          <BookInfo titulo={libro.titulo} autor={libro.autor} precio={libro.precio} />
          
        </div>
      </Link>
    </div>
  );
}

// --- SUB-COMPONENTES DE PRESENTACIÓN ---

function BookImage({ src, alt, isPriority }) {
  return (
    <div className="relative w-36 h-56 mb-5 shadow-md">
      <Image 
        src={src} 
        alt={`Portada de ${alt}`}
        fill
        className="object-cover rounded-sm"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={isPriority} 
      />
    </div>
  );
}

function BookInfo({ titulo, autor, precio }) {
  return (
    <>
      <h2 className="font-serif font-bold text-lg text-gray-900 leading-snug mb-2 line-clamp-2">
        {titulo}
      </h2>
      <p className="font-sans text-sm text-gray-500 font-medium mb-1">
        {autor}
      </p>
      <p className="font-sans font-bold text-gray-800 mt-auto">
        ${Number(precio).toFixed(2)} {/* Aplicamos el fix que vimos antes */}
      </p>
    </>
  );
}