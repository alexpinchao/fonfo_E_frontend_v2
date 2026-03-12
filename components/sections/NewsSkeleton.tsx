import React from "react";
import { CardSkeleton } from "../ui/CardSkeleton";

export const NewsSkeleton = () =>{
   // un array de 3 elementos para iterar y mostrar 3 tarjetas falsas
  const skeletonCards = [1, 2, 3];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 w-full">
      {/* Placeholder del título de la sección */}
      <div className="w-64 h-10 bg-gray-200 rounded-lg animate-pulse mb-10"></div>

      {/* Grid de tarjetas (Coincide con el layout de tus cards reales) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 2. Mapeamos un arreglo de 3 elementos para renderizar 3 tarjetas */}
        {skeletonCards.map((index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};