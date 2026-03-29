import { Suspense } from "react";
import { obtenerLibros } from "@/lib/data";
import LibrosSkeleton from "./loading";
import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";

export const metadata = {
  title: "Catálogo | LibrosStore",
  description: "Descubre tu próxima gran historia en LibrosStore. Explora nuestro catálogo de novedades y clásicos.",
  openGraph: {
    title: "Catálogo | LibrosStore",
    description: "Explora nuestro catálogo de libros técnicos, ficción y clásicos.",
    url: "https://librosstore.com",
    siteName: "LibrosStore",
    locale: "es_ES",
    type: "website",
  },
};

export default async function LibrosDashboard({ searchParams }) {
    // Extraemos la variable "q" de la URL (ej: /?q=principito)
  const resolvedParams = await searchParams;
  const query = resolvedParams?.q || "";
  return (
    <main className="max-w-5xl mx-auto p-8 space-y-8">
      <header className="text-center mt-6">
        <h1 className="font-serif text-3xl md:text-4xl text-gray-800 mb-6">
          Tu próxima gran historia comienza aquí
        </h1>
        
        {/* 2. COLOCAMOS LA BARRA DE BÚSQUEDA */}
        <SearchBar />
      </header>
      
      <section>
        {/* 
          TRUCO PRO: Al poner key={query}, forzamos a React a mostrar 
          el Skeleton de carga cada vez que el usuario hace una nueva búsqueda.
        */}
        <Suspense fallback={<LibrosSkeleton />} key={query}>
          {/* Pasamos la palabra buscada al componente que lista los libros */}
          <LibrosList query={query} />
        </Suspense>
      </section>
    </main>
  );
}

async function LibrosList({ query }) {
  const libros = await obtenerLibros();

  // Filtramos por título O por autor (convertimos todo a minúsculas para que no haya errores)
  const librosFiltrados = libros.filter((libro) => 
    libro.titulo.toLowerCase().includes(query.toLowerCase()) ||
    libro.autor.toLowerCase().includes(query.toLowerCase())
  );

  // Si buscó algo que no existe, mostramos un mensaje amigable
  if (librosFiltrados.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="font-serif text-2xl text-gray-800 mb-2">No se encontraron resultados</h2>
        <p className="font-sans text-gray-500">Intenta buscar con otros términos.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
      {librosFiltrados.map((libro) => (
        <BookCard key={libro.id} libro={libro} />
      ))}
    </div>
  );
}