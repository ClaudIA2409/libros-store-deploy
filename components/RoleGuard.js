// components/RoleGuard.js
"use client";

import { useUser } from "@/hooks/useUser"; 
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RoleGuard({ allowedRole }) {
  const { usuario } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Si el rol del usuario actual NO es el rol permitido para esta página...
    if (usuario.rol !== allowedRole) {
      // Lo redirigimos a la página principal inmediatamente
      router.push("/");
    }
  },[usuario.rol, allowedRole, router]);

  // Este componente es "invisible", no dibuja nada en la pantalla
  return null; 
}