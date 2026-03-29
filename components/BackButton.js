import Link from "next/link";

export default function BackButton() {
  return (
    <Link
      href="/"
      className="inline-block mb-6 text-[#8B4513] hover:underline font-sans font-medium transition-all active:scale-95"
    >
      &larr; Volver al catálogo
    </Link>
  );
}