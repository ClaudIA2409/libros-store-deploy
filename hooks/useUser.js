// hooks/useUser.js
"use client";

import { createContext, useContext, useState } from "react";

// Creamos un contexto de React para compartir el usuario en toda la app
const UserContext = createContext();

export function UserProvider({ children }) {
  // Estado inicial: Empezamos como Lector
  const [usuario, setUsuario] = useState({ nombre: "Lector Invitado", rol: "lector" });

  const cambiarRol = (nuevoRol) => {
    if (nuevoRol === "admin") {
      setUsuario({ nombre: "Administrador", rol: "admin" });
    } else {
      setUsuario({ nombre: "Lector Invitado", rol: "lector" });
    }
  };

  return (
    <UserContext.Provider value={{ usuario, cambiarRol }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}