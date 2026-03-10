"use client";

import React from "react";
import { Button } from "./ButtonInteracive";

export interface ErrorMessageProps {
    /** El mensaje descriptivo del error */
    message: string;
    /** Funcion opcional para reiniciar la accion */
    onRetry?: ()=> void;
}

export const ErrorMessage = ({ message,onRetry}:ErrorMessageProps) =>{
    return (
        <div className="w-full p-6 bg-feedback-danger/10 border border-feedback-danger/20 rounded-2xl flex flex-col items-center justify-center text-center gap-4 transition-all">
      
      {/* Ícono de Alerta (Warning/Danger) usando color feedback-danger */}
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-12 w-12 text-feedback-danger" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>

      {/* Mensaje de Error */}
      <div className="text-feedback-danger font-bold text-lg">
        ¡Ups! Algo salió mal
      </div>
      <p className="text-gray-600 font-medium max-w-md">
        {message}
      </p>

      {/* Botón condicional: Solo se renderiza si onRetry existe */}
      {onRetry && (
        <div className="mt-2">
          <Button variant="danger" size="small" onClick={onRetry}>
            Reintentar conexión
          </Button>
        </div>
      )}
    </div>
    )
}