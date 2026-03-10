import React from "react";

export const NewsSkeleton = () =>{
   // un array de 3 elementos para iterar y mostrar 3 tarjetas falsas
  const skeletonCards = [1, 2, 3];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 w-full animate-pulse">
      {/* Placeholder del título de la sección */}
      <div className="h-8 bg-gray-200 rounded-lg w-48 mb-10"></div>

      {/* Grid de tarjetas (Coincide con el layout de tus cards reales) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skeletonCards.map((index) => (
          <div key={index} className="bg-white rounded-3xl overflow-hidden border border-gray-100 flex flex-col h-full shadow-sm">
            {/* Imagen placeholder (aspect-video mantiene la proporción 16:9) */}
            <div className="aspect-video w-full bg-gray-200"></div>
            
            {/* Contenido placeholder */}
            <div className="p-8 flex flex-col gap-4">
              <div className="h-6 bg-gray-300 rounded-md w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded-md w-full mt-2"></div>
              <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded-md w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};