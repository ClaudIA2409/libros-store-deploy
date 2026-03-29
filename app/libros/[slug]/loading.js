export default function LoadingDetalleLibro() {
  return (
    <main className="max-w-5xl mx-auto p-8">
      {/* Skeleton del botón volver */}
      <div className="w-32 h-5 bg-slate-200 rounded-md mb-6 animate-pulse" />

      <article className="bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-10 md:gap-16 shadow-sm border border-gray-100 animate-pulse">
        
        {/* Columna Izquierda: Skeleton de la Portada */}
        <div className="w-full md:w-1/3 flex justify-center shrink-0">
          <div className="w-64 h-96 bg-slate-200 shadow-xl rounded-sm" />
        </div>

        {/* Columna Derecha: Skeleton de Textos */}
        <div className="w-full md:w-2/3 flex flex-col justify-center">
          {/* Título */}
          <div className="h-12 bg-slate-200 rounded-lg w-full md:w-3/4 mb-4" />
          
          {/* Autor y Precio */}
          <div className="h-6 bg-slate-200 rounded-md w-1/2 mb-2" />
          <div className="h-6 bg-slate-300 rounded-md w-1/4 mb-6" />
          
          {/* Sinopsis */}
          <div className="space-y-3 mb-8">
            <div className="h-4 bg-slate-200 rounded-md w-full" />
            <div className="h-4 bg-slate-200 rounded-md w-full" />
            <div className="h-4 bg-slate-200 rounded-md w-5/6" />
            <div className="h-4 bg-slate-200 rounded-md w-4/6" />
          </div>

          {/* Skeleton del Botón de Carrito */}
          <div className="h-12 bg-slate-300 rounded-full w-full md:w-48 mt-auto" />
        </div>
      </article>
    </main>
  );
}