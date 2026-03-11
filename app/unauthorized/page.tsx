"use client" ;

import React from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';// Importamos la función de cierre de sesión
import { Button } from '@/components/ui/ButtonInteracive';

export default function UnauthorizedPage (){
    return (
// Aplicamos un layout centrado, ocupando toda la pantalla (sin menús de admin)
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 bg-gray-50">
      
      <div className="max-w-md w-full text-center space-y-8 bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        
        {/* 1. Código visual de error 403 */}
        <div className="relative">
          <h1 className="text-9xl font-extrabold text-gray-200 tracking-widest">
            403
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Ícono de candado para reforzar la idea de "Acceso Denegado" */}
            <div className="bg-feedback-danger/10 p-4 rounded-full text-feedback-danger">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
        </div>

        {/* 2. Mensaje de permisos */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-[#002030]">
            Acceso Restringido
          </h2>
          <p className="text-gray-600 font-medium">
            No tiene permisos para acceder a esta sección. Esta área es exclusiva para administradores de Fondo Emprender.
          </p>
        </div>

        {/* 3. Botones de acción */}
        <div className="flex flex-col gap-4 pt-4">
          {/* Botón: Volver al inicio */}
          <Link href="/" className="w-full">
            <Button variant="primary" size="medium" className="w-full">
              Volver al inicio
            </Button>
          </Link>

          {/* Botón: Cerrar sesión */}
          <Button 
            variant="secondary" 
            size="medium" 
            className="w-full"
            onClick={() => signOut({ callbackUrl: '/' })} 
          >
            Cerrar sesión
          </Button>
        </div>

      </div>
    </div>
  );
}