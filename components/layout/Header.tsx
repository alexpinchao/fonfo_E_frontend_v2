import React from "react";
import Link from "next/link";
import { Button } from "../ui/ButtonInteracive";

export const Header = () => {
    return (
       < header className="bg-white border-b border-gray-200 sticky top-0 z-50 w-full shadow-sm">
      {/* Contenedor principal con ancho máximo centrado */}
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. Logotipo y Nombre de Marca */}
        <Link 
          href="/" 
          className="flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary rounded-lg"
          aria-label="Ir a la página de inicio de Fondo Emprender"
        >
          {/* Símbolo temporal (hasta que tengas un logo real en SVG/IMG) */}
          <div className="w-10 h-10 bg-brand-govco rounded-lg flex items-center justify-center text-white font-extrabold text-lg">
            FE
          </div>
          {/* Título usando tu escala tipográfica personalizada */}
          <span className="text-heading-4 md:text-heading-3 font-extrabold text-brand-tertiary">
            Fondo Emprender
          </span>
        </Link>

        {/* 2. Navegación Principal (Oculta en móviles, visible en desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-body-base font-medium text-gray-600 hover:text-brand-primary transition-colors">
            Inicio
          </Link>
          <Link href="/becas" className="text-body-base font-medium text-gray-600 hover:text-brand-primary transition-colors">
            Becas
          </Link>
          <Link href="/creditos" className="text-body-base font-medium text-gray-600 hover:text-brand-primary transition-colors">
            Créditos
          </Link>
          <Link href="/contacto" className="text-body-base font-medium text-gray-600 hover:text-brand-primary transition-colors">
            Contacto
          </Link>
        </nav>

        {/* 3. Acciones de Usuario (Botones) */}
        <div className="flex items-center gap-4">
          {/* Usamos las variantes de tu Sistema de Diseño */}
          <div className="hidden md:block">
            <Button variant="secondary" size="small">
              Ingresar
            </Button>
          </div>
          <Button variant="primary" size="small">
            Regístrate
          </Button>
        </div>

      </div>
    </header>
    );
};