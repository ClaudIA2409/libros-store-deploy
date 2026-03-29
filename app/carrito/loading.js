// app/carrito/loading.js

// 1. COMPONENTE PRINCIPAL (Orquestador visual)
export default function LoadingCarrito() {
  return (
    <main className="max-w-6xl mx-auto p-8 mt-4 animate-pulse">
      
      <div className="w-40 h-5 bg-slate-200 rounded-md mb-6" />
      <div className="w-48 h-10 bg-slate-200 rounded-lg mb-8" />

      {/* Layout */}
      <div className="flex flex-col lg:flex-row gap-10">
        <SkeletonCartItemsList />
        <SkeletonOrderSummary />
      </div>

    </main>
  );
}

// ---SUB-COMPONENTES---

function SkeletonCartItemsList() {
  return (
    <div className="w-full lg:w-2/3 space-y-6">
      <div className="hidden md:flex justify-between border-b pb-2 px-4">
        <div className="w-20 h-4 bg-slate-200 rounded-md" />
        <div className="w-32 h-4 bg-slate-200 rounded-md" />
      </div>

      {[1, 2].map((i) => (
        <SkeletonCartItem key={i} />
      ))}
    </div>
  );
}

function SkeletonCartItem() {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-6 items-center">
      <div className="w-20 h-32 bg-slate-200 rounded-sm shrink-0" />
      
      <div className="flex-1 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="space-y-2 w-full max-w-[200px]">
          <div className="h-6 bg-slate-200 rounded-md w-full" />
          <div className="h-4 bg-slate-200 rounded-md w-3/4" />
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
          <div className="h-6 bg-slate-300 rounded-md w-20" />
          <div className="h-4 bg-slate-200 rounded-md w-28" />
        </div>
      </div>
    </div>
  );
}

function SkeletonOrderSummary() {
  return (
    <aside className="w-full lg:w-1/3">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 sticky top-24">
        <div className="h-4 bg-slate-200 rounded-md w-1/2 mb-6" />
        
        <div className="flex justify-between border-b pb-6 mb-6">
          <div className="h-5 bg-slate-200 rounded-md w-1/2" />
          <div className="h-5 bg-slate-200 rounded-md w-1/4" />
        </div>
        
        <div className="flex justify-between mb-8">
          <div className="h-8 bg-slate-300 rounded-md w-1/3" />
          <div className="h-8 bg-slate-300 rounded-md w-1/3" />
        </div>

        <div className="h-14 bg-slate-300 rounded-full w-full" />
      </div>
    </aside>
  );
}