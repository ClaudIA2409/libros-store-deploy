export default function BookCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center h-full animate-pulse">
      
      {/* Rectángulo para la Imagen */}
      <div className="w-36 h-56 bg-slate-200 rounded-sm mb-5 shadow-sm" />

      {/* Líneas para el Título */}
      <div className="h-5 bg-slate-200 rounded-md w-3/4 mb-3" />
      <div className="h-5 bg-slate-200 rounded-md w-1/2 mb-4" />

      {/* Línea para el Autor */}
      <div className="h-4 bg-slate-200 rounded-md w-1/3 mb-2" />

      {/* Línea para el Precio (mt-auto lo empuja hacia abajo igual que la tarjeta real) */}
      <div className="h-5 bg-slate-300 rounded-md w-1/4 mt-auto" />
      
    </div>
  );
}