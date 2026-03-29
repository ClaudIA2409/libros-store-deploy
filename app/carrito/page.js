import Link from "next/link";
import Image from "next/image";
import { obtenerCarrito, obtenerLibros } from "@/lib/data";
import RemoveFromCartButton from "@/components/RemoveFromCartButton";
import RoleGuard from "@/components/RoleGuard";
import BackButton from "@/components/BackButton";

export const metadata = {
  title: "Mi Carrito",
};
// Cachear estáticamente un carrito es un antipatrón en e-commerce (mostraría datos viejos)
// Calcular los libros en tiempo real
export const dynamic = "force-dynamic";

export default async function CarritoPage() {
  // 1. Obtenemos los IDs en el carrito y la lista de todos los libros
  const carritoIds = await obtenerCarrito();
  const todosLosLibros = await obtenerLibros();

  // 2. Filtramos para quedarnos solo con los objetos de los libros comprados
  const librosEnCarrito = todosLosLibros.filter((libro) =>
    carritoIds.includes(libro.id)
  );

  // 3. Calculamos el Total
  const total = librosEnCarrito.reduce((suma, libro) => suma + libro.precio, 0);

  return (
    <main className="max-w-6xl mx-auto p-8 mt-4">
      {/*COLOCAMOS EL GUARDIÁN AQUÍ!!*/}
      <RoleGuard allowedRole="lector" />
      
      <BackButton/>

      <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-8">
        Mi carrito
      </h1>

      {/* RENDERIZADO CONDICIONAL: Si el carrito está vacío */}
      {librosEnCarrito.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          <CartItemsList libros={librosEnCarrito} />
          <OrderSummary cantidad={librosEnCarrito.length} total={total} />
        </div>
      )}
    </main>
  );
}

// --- SUB-COMPONENTES DE UI ---

function EmptyCart() {
  return (
    <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 flex flex-col items-center text-center">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="#8B4513" className="w-24 h-24 mb-6 opacity-80">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
      </svg>
      <h2 className="font-serif text-2xl text-gray-800 mb-4">Tu carrito de LibrosStore está vacío</h2>
      <Link href="/" className="px-8 py-3 bg-[#8B4513] text-[#F9F6F0] font-sans font-semibold rounded-full hover:bg-[#70360F] transition-all shadow-md">
        Continúa comprando aquí
      </Link>
    </div>
  );
}

function CartItemsList({ libros }) {
  return (
    <div className="w-full lg:w-2/3 space-y-6">
      <div className="hidden md:flex justify-between border-b pb-2 text-sm text-gray-500 font-sans font-medium px-4">
        <span>Producto</span>
        <span>Precio y Acciones</span>
      </div>

      {libros.map((libro) => (
        <CartItem key={libro.id} libro={libro} />
      ))}
    </div>
  );
}

function CartItem({ libro }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-6 items-center">
      {/* Portada */}
      <Link href={`/libros/${libro.slug}`} className="relative w-20 h-32 shrink-0 shadow-sm rounded-sm overflow-hidden block group">
        <Image 
          src={libro.imagen} 
          alt={libro.titulo} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-300" 
          priority 
          sizes="80px"
        />
      </Link>
      
      {/* Detalles y Acciones */}
      <div className="flex-1 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <Link href={`/libros/${libro.slug}`} className="hover:underline decoration-[#8B4513] decoration-2 underline-offset-2 transition-all">
            <h3 className="font-serif font-bold text-lg text-gray-900 leading-tight mb-1">
              {libro.titulo}
            </h3>
          </Link>
          <p className="font-sans text-sm text-gray-500">{libro.autor}</p>
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
          <p className="font-sans font-bold text-gray-900 text-lg">
            ${Number(libro.precio).toFixed(2)}
          </p>
          <RemoveFromCartButton libroId={libro.id} />
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ cantidad, total }){
  return(
    <aside className="w-full lg:w-1/3">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#8B4513] sticky top-24">
        <h2 className="font-sans text-sm font-bold text-gray-500 tracking-wider mb-6 uppercase">
          Resumen de compra
        </h2>
        
        <div className="space-y-4 border-b pb-6 mb-6">
          <div className="flex justify-between font-sans text-gray-700">
            <span>Subtotal ({cantidad} productos)</span>
            <span>${Number(total).toFixed(2)}</span>
          </div>
        </div>
        
        <div className="flex justify-between font-sans font-bold text-2xl text-[#8B4513] mb-8">
          <span>Total</span>
          <span>${Number(total).toFixed(2)}</span>
        </div>

        {/* Botón de pago (Visual) */}
        <button className="w-full px-8 py-4 bg-amber-400 text-amber-950 font-sans font-bold text-lg rounded-full hover:bg-amber-500 transition-colors shadow-sm">
          Proceder al pago
        </button>
      </div>
    </aside>
  );
}