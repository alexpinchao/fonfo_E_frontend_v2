import React from "react";

export const CardSkeleton=() => {
    return (
        // Contenedor principal con la animación de respiración (pulse)
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse flex flex-col h-full">
      
      {/* Esqueleto de la imagen (mantiene la proporción 16:9 para evitar CLS) */}
      <div className="w-full aspect-video bg-gray-200"></div>
      
      {/* Contenedor del contenido */}
      <div className="p-6 flex flex-col gap-4 flex-grow">
        {/* Esqueleto de la etiqueta/categoría */}
        <div className="w-20 h-5 bg-gray-200 rounded-full"></div>
        
        {/* Esqueleto del título (2 líneas) */}
        <div className="space-y-2 mt-2">
          <div className="w-full h-6 bg-gray-300 rounded-md"></div>
          <div className="w-4/5 h-6 bg-gray-300 rounded-md"></div>
        </div>
        
        {/* Esqueleto de la fecha o autor */}
        <div className="w-1/3 h-4 bg-gray-200 rounded-md mt-auto pt-4"></div>
      </div>
      
    </div>
    );
};