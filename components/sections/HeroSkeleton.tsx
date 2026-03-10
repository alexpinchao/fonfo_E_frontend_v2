import React from "react";

export const HeroSkeleton = ()=>{
    return (
        // Contenedor principal con la animación pulse de Tailwind
    <section className="w-full max-w-7xl mx-auto px-6 mt-8 animate-pulse">
      <div className="w-full h-[400px] md:h-[500px] bg-gray-200 rounded-3xl flex flex-col justify-center px-8 md:px-16">
        
        {/* Placeholder para el Título */}
        <div className="h-12 md:h-16 bg-gray-300 rounded-lg w-full md:w-2/3 mb-6"></div>
        <div className="h-12 md:h-16 bg-gray-300 rounded-lg w-3/4 md:w-1/2 mb-8"></div>
        
        {/* Placeholder para la descripción */}
        <div className="h-4 bg-gray-300 rounded-md w-full md:w-1/2 mb-3"></div>
        <div className="h-4 bg-gray-300 rounded-md w-5/6 md:w-2/5 mb-10"></div>
        
        {/* Placeholder para el botón */}
        <div className="h-12 bg-gray-400 rounded-lg w-40"></div>
        
      </div>
    </section>
    );
};
