import Link from "next/link";

export default function LibroNotFound() {
  return (
    <main className="max-w-3xl mx-auto p-12 text-center mt-10">
      <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
        
        {/* Ícono de advertencia o libro roto (SVG simple) */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#8B4513" className="w-20 h-20 mb-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>

        <h1 className="font-serif text-5xl font-bold text-gray-900 mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl text-gray-800 mb-6">
          Libro no encontrado
        </h2>
        <p className="font-sans text-gray-600 mb-8 max-w-md">
          Lo sentimos, el libro que estás buscando no existe en nuestro catálogo o el enlace es incorrecto.
        </p>

        <Link 
          href="/" 
          className="inline-flex px-8 py-3 bg-[#8B4513] text-[#F9F6F0] font-sans font-semibold rounded-full hover:bg-[#70360F] active:scale-95 transition-all shadow-md"
        >
          Volver al catálogo principal
        </Link>
        
      </div>
    </main>
  );
}