// app/loading.js
import BookCardSkeleton from "@/components/BookCardSkeleton";

export default function LibrosSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
      {/* Generamos 6 tarjetas fantasma */}
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <BookCardSkeleton key={i} />
      ))}
    </div>
  );
}