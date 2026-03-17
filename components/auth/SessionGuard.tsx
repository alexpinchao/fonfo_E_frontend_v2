"use client";

import React, { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '../ui/ButtonInteracive';

export const SessionGuard = () => {
  // Extraemos la sesión y la función 'update' (que fuerza a NextAuth a recargar el token)
  const { data: session, update } = useSession();
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    // Si no hay sesión, no hacemos nada
    if (!session?.expires) return;

    // Creamos un temporizador que se ejecuta cada 1 minuto (60000 ms)
    const interval = setInterval(() => {
      const expiresAt = new Date(session.expires).getTime();
      const now = Date.now();
      const timeRemaining = expiresAt - now;

      // 1. Si el backend falló al renovar el token (el error que configuramos en route.ts)
      // @ts-ignore
      if (session.error === "RefreshAccessTokenError") {
        signOut({ callbackUrl: '/login' });
      }

      // 2. Si faltan MENOS DE 5 MINUTOS (300,000 ms), mostramos el modal
      if (timeRemaining < 300000 && timeRemaining > 0) {
        setShowWarning(true);
      } 
      // 3. Si el tiempo llegó a cero, lo expulsamos
      else if (timeRemaining <= 0) {
        signOut({ callbackUrl: '/login' });
      }
    }, 60000);

    return () => clearInterval(interval); // Limpiamos el temporizador al desmontar
  }, [session]);

  const handleExtendSession = async () => {
    // Esto llama al backend silenciosamente para renovar la sesión
    await update(); 
    setShowWarning(false);
  };

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' });
  };

  // Si no hay advertencia, el componente es invisible
  if (!showWarning) return null;

  // Si hay advertencia, renderizamos el Modal
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full mx-4 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-center mb-4">
          <span className="text-4xl">⏱️</span>
        </div>
        <h3 className="text-xl font-bold text-center text-[#002030] mb-2">
          Tu sesión está por expirar
        </h3>
        <p className="text-center text-gray-600 mb-6">
          Por seguridad, cerraremos tu sesión por inactividad. ¿Deseas seguir conectado?
        </p>
        <div className="flex gap-4">
          <Button 
            variant="secondary" 
            className="w-full text-gray-600" 
            onClick={handleLogout}
          >
            Cerrar Sesión
          </Button>
          <Button 
            variant="primary" 
            className="w-full" 
            onClick={handleExtendSession}
          >
            Continuar
          </Button>
        </div>
      </div>
    </div>
  );
};