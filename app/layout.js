import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { obtenerCarrito } from "@/lib/data";
import { UserProvider } from "@/hooks/useUser";
import UserControls from "@/components/UserControls";

//Configuramos las fuentes
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' });

export const metadata = {
  title: {
    template: "%s | LibrosStore", // %s será reemplazado por el título de cada página
    default: "LibrosStore - Tu próxima gran historia", // Título por defecto si una página no tiene
  },
  description: "Tu próxima gran historia comienza aquí. Explora nuestro catálogo.",
};

export async function Navbar() {
  const carrito = await obtenerCarrito();
  const cantidadEnCarrito = carrito.length;
  return (
    <nav className="h-16 w-full bg-[#8B4513] text-[#F9F6F0] flex items-center justify-between px-8 sticky top-0 z-50 shadow-md">
      <Link href="/">
        <h1 className="font-serif font-bold text-xl tracking-wide">LibrosStore</h1>
      </Link>
      {/* Delegamos los controles y el hook al Client Component */}
      <UserControls cantidadCarrito={cantidadEnCarrito} />
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      {/*Color de fondo crema claro como el mockup y variables de fuentes */}
      <body className={`${inter.variable} ${lora.variable} font-sans min-h-screen antialiased bg-[#F9F6F0] text-slate-900`}>
        <UserProvider>{/*cambio aca!!!!!!!!!!! */}
          <Navbar/>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}