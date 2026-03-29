import { obtenerCarrito, obtenerLibroPorSlug, obtenerLibros } from "@/lib/data";
import Image from "next/image";
import AddToCartForm from "@/components/AddToCartForm";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import AdminDetailActions from "@/components/AdminDetailActions";

// BONUS SEO (Requisito): Inyecta metadatos y opengraph
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const libro = await obtenerLibroPorSlug(slug);

  if (!libro) return { title: "Libro no encontrado" };
  return {
    title: libro.titulo,
    description: libro.sinopsis,
    openGraph: {
      title: `${libro.titulo} | LibrosStore`,
      description: libro.sinopsis,
      images: [{ url: libro.imagen }], // Esto hace que la portada se vea al compartir el link
    },
  };
}

// Requisito para pre-renderizar el Top 10
export async function generateStaticParams() {
  // 1. Traemos todos los libros de nuestra base de datos simulada
  const libros = await obtenerLibros();

  // 2. Cortamos el array para quedarnos solo con los 10 primeros (Top 10)
  const top10Libros = libros.slice(0, 10);

  // 3. Devolvemos un array de objetos indicando el "slug" de cada uno.
  // Next.js leerá esto y generará el HTML estático de estas 10 rutas.
  return top10Libros.map((libro) => ({
    slug: libro.slug,
  }));
}

// Orquestador
export default async function LibroDetail({ params }) {
  const { slug } = await params;
  const libro = await obtenerLibroPorSlug(slug);

  if (!libro) {
    notFound();
  }

  // Lógica del carrito
  const carrito = await obtenerCarrito();
  const yaEnCarrito = carrito.includes(libro.id);

  return (
    <main className="max-w-5xl mx-auto p-8">
      <BackButton />

      <article className="bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-10 md:gap-16 shadow-sm border border-gray-100">
        <BookCover titulo={libro.titulo} imagen={libro.imagen} />
        <BookInfo libro={libro} yaEnCarrito={yaEnCarrito} />
      </article>
    </main>
  );
}


// --- SUB-COMPONENTES ---

function BookCover({ titulo, imagen }) {
  return (
    <div className="w-full md:w-1/3 flex justify-center shrink-0">
      <div className="relative w-64 h-96 shadow-2xl rounded-sm overflow-hidden">
        <Image
          src={imagen}
          alt={`Portada de ${titulo}`}
          fill
          priority // Crucial para LCP rápido
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
    </div>
  );
}

function BookInfo({ libro, yaEnCarrito }) {
  return (
    <div className="w-full md:w-2/3 flex flex-col justify-center">
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
        {libro.titulo}
      </h1>

      <p className="font-sans text-lg text-gray-700 mb-2">
        <span className="font-semibold">Autor:</span> {libro.autor}
      </p>

      <p className="font-sans text-xl text-gray-900 font-bold mb-6">
        Precio: ${Number(libro.precio).toFixed(2)}
      </p>

      <div className="font-sans text-gray-600 leading-relaxed space-y-4">
        <p>
          <span className="font-semibold text-gray-800">Sinopsis: </span>
          {libro.sinopsis}
        </p>
      </div>

      <AddToCartForm libroId={libro.id} yaEnCarrito={yaEnCarrito} />
      <AdminDetailActions libroId={libro.id} slug={libro.slug} />
    </div>
  );
}