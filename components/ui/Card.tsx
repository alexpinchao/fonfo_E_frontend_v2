import { title } from "process";
import React from "react";
import { ClassNames } from "storybook/theming";

export interface CardProps {
    /** Ruta de la imagen (opcional) */
  imageSrc?: string;
  /** Texto alternativo para la imagen */
  imageAlt?: string;
  /** Título de la tarjeta (obligatorio) */
  title: string;
  /** Descripción o cuerpo de texto (obligatorio) */
  description: string;
  /** Contenido opcional para el pie de página (ej: un botón) */
  footerAction?: React.ReactNode;
  /** Clase CSS adicional opcional */
  className?: string;
}

export const Card = ({
    imageSrc,
    imageAlt = "Imagen de tarjeta",
    title,
    description,
    footerAction,
    className = '',
}: CardProps) => {
    return (
    <div className={`
      /* Contenedor principal: blanco, bordes redondeados amplios, sombra suave */
      bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] 
      border border-gray-100 flex flex-col w-full max-w-sm
      transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1
      ${className}
    `}>
      {/* 1. Sección de Imagen (solo si se proporciona imageSrc) */}
      {imageSrc && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
    )}

    {/* 2. Sección de Contenido (Padding amplio basado en la escala de 32px/48px) */}
      <div className="p-8 flex flex-col gap-3 flex-grow">
        {/* Título: Usando tu color dark Cerulean-blue (#002030) y peso extra bold */}
        <h3 className="text-[#002030] text-2xl font-extrabold m-0 leading-tight">
          {title}
        </h3>
        
        {/* Descripción: Usando color gris (#666) y peso normal */}
        <p className="text-gray-600 text-base font-normal m-0 leading-relaxed">
          {description}
        </p>
      </div>

      {/* 3. Sección de Pie de página (Separador y padding vertical) */}
      {footerAction && (
        <div className="px-8 pb-8 pt-0 mt-auto">
          <div className="border-t border-gray-100 pt-6">
            {footerAction}
          </div>
        </div>
      )}
    </div>
    );
};