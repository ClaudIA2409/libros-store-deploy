// app/editar-libro/[slug]/loading.js

export default function LoadingEditarLibro() {
  return (
    <main className="max-w-3xl mx-auto p-8 mt-6 animate-pulse">
      
      {/* Botón Volver */}
      <div className="w-32 h-5 bg-slate-200 rounded-md mb-6" />

      <div className="bg-[#F9F6F0] p-10 md:p-14 rounded-2xl shadow-sm border border-[#e8dcc7]">
        {/* Título */}
        <div className="h-10 bg-slate-200 rounded-lg w-1/2 mx-auto mb-8" />
        
        {/* Simulación de los 5 campos del formulario */}
        <div className="space-y-6 max-w-xl mx-auto">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i}>
              <div className="h-4 bg-slate-200 rounded-md w-1/4 mb-1" /> {/* Label */}
              <div className={`w-full bg-slate-200 rounded-md ${i === 5 ? 'h-24' : 'h-12'}`} /> {/* Input (el 5 es el textarea) */}
            </div>
          ))}

          {/* Botones */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <div className="h-12 w-32 bg-slate-200 rounded-full" />
            <div className="h-12 w-48 bg-slate-300 rounded-full" />
          </div>
        </div>
      </div>
    </main>
  );
}