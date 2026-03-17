"use client";

import React from 'react';
import { signOut, useSession } from 'next-auth/react';
import { Button } from '../ui/ButtonInteracive';

export const AdminHeader = () => {
    // Extraemos los datos del usuario logueado para mostrar su nombre
  const { data: session } = useSession();

  const handleLogout = async () => {
    // signOut de NextAuth hace 3 cosas mágicas:
    // 1. Destruye la sesión en el cliente.
    // 2. Borra las cookies seguras del navegador.
    // 3. Te redirige a la URL que le indiques.
    await signOut({ 
      callbackUrl: '/login', // Redirigimos a /login después de logout
      redirect: true 
    });
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-[#002030]">Panel de Administración</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600 hidden md:block">
          Hola, <strong>{session?.user?.name || 'Administrador'}</strong>
        </span>
        
        <Button 
          variant="secondary" //  variante "outline" o similar
          size="small"
          onClick={handleLogout}
          className="text-feedback-danger border-feedback-danger hover:bg-feedback-danger/10"
        >
          Cerrar Sesión
        </Button>
      </div>
    </header>
  );
};