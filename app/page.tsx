import React from 'react';
import { ColorPalette } from '../components/ui/ColorPalette';

import { Button } from '../components/ui/ButtonInteracive'; // <-- ¡Importamos nuestro nuevo botón!
import { Card } from '@/components/ui/Card';


export default function Home() {
  // 1. Datos de Colores (Brand y Feedback)
  const projectColors = {
    brand: [
      { semanticName: 'primary', description: 'lime', hex: '#39A900', rgb: 'rgb(57, 169, 0)', shade: '500', contrastWhite: '6.85 AAA', contrastBlack: '3.07' },
      { semanticName: 'secondary', description: 'celeste', hex: '#00CCCC', rgb: 'rgb(0, 204, 204)', shade: '500', contrastWhite: '3.08 AAA', contrastBlack: '6.84' },
      { semanticName: 'tertiary', description: 'cerulean-blue', hex: '#002030', rgb: 'rgb(0, 32, 48)', shade: '800', contrastWhite: '17.38 AAA', contrastBlack: '1.20' },
      { semanticName: 'corporate', description: 'green', hex: '#007832', rgb: 'rgb(0, 120, 50)', shade: '500', contrastWhite: '5.60 AAA', contrastBlack: '3.75' },
      { semanticName: 'gov.co', description: 'azul cobalt', hex: '#004884', rgb: 'rgb(0, 72, 132)', shade: '500', contrastWhite: '8.84 AAA', contrastBlack: '2.37' },
    ],
    feedback: [
      { semanticName: 'success', description: 'lime', hex: '#39A900', rgb: 'rgb(57, 169, 0)', shade: '500', contrastWhite: '6.85 AAA', contrastBlack: '3.07' },
      { semanticName: 'danger', description: 'Red', hex: '#FF1F1F', rgb: 'rgb(255, 31, 31)', shade: '500', contrastWhite: '3.81 AA', contrastBlack: '5.47' },
      { semanticName: 'warning', description: 'yellowrange', hex: '#FDC300', rgb: 'rgb(253, 195, 0)', shade: '500', contrastWhite: '1.87', contrastBlack: '10.90 AAA' },
      { semanticName: 'info', description: 'celeste', hex: '#00CCCC', rgb: 'rgb(0, 204, 204)', shade: '500', contrastWhite: '3.08 AAA', contrastBlack: '6.84' },
    ],
  };

  // 2. Datos de Tipografía
  const projectTypography = [
    { name: 'Heading / 1', weight: 800, size: '48px' },
    { name: 'Heading / 2', weight: 800, size: '36px' },
    { name: 'Heading / 3', weight: 700, size: '24px' },
    { name: 'Heading / 4', weight: 700, size: '20px' },
    { name: 'Body / Large', weight: 400, size: '18px' },
    { name: 'Body / Base', weight: 400, size: '16px' },
    { name: 'Body / Small', weight: 400, size: '14px' },
    { name: 'Label / Large', weight: 700, size: '18px' },
    { name: 'Label / Base', weight: 700, size: '16px' },
    { name: 'Label / Small', weight: 700, size: '14px' },
  ];

  // 3. Datos de Espaciado (Escala de 8px)
  const projectSpacing = [
    { name: 'Small (Pequeño)', value: '8px' },
    { name: 'Medium (Mediano)', value: '16px' },
    { name: 'Large (Grande)', value: '32px' },
    { name: 'X-Large (Extra Grande)', value: '48px' },
  ];

  // 4. Renderizado de la página
  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      
      {/* Cabecera de la página */}
      <div style={{ padding: '32px 40px', backgroundColor: '#ffffff', borderBottom: '1px solid #E0E0E0' }}>
        <h1 style={{ margin: 0, fontFamily: 'Inter, sans-serif', color: '#002030', fontSize: '32px', fontWeight: 800 }}>
          Mi Sistema de Diseño Global
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontFamily: 'Inter, sans-serif', fontSize: '16px' }}>
          Entorno de Next.js — Puerto 3000
        </p>
      </div>
      
      {/* Inserción del componente principal */}
      <ColorPalette 
        colors={projectColors} 
        typography={projectTypography} 
        spacing={projectSpacing} 
      />
      

      {/* --- NUEVA SECCIÓN: PRUEBA DE COMPONENTES INTERACTIVOS --- */}
      <div className="px-10 mt-12">
        <h2 className="text-xl text-gray-400 font-normal mb-8 uppercase tracking-wider">
          Componentes Interactivos
        </h2>
        
        <div className="bg-white p-12 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col gap-10 w-fit">
          
          {/* Fila 1: Variantes de Botones */}
          <div>
            <h3 className="text-[#002030] font-bold mb-4">Variantes</h3>
            <div className="flex items-center gap-6">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="danger">Danger Button</Button>
              <Button variant="govco">Govco Button</Button>
            </div>
          </div>

          {/* Fila 2: Tamaños de Botones */}
          <div>
            <h3 className="text-[#002030] font-bold mb-4">Tamaños (Primary)</h3>
            <div className="flex items-center gap-6">
              <Button variant="primary" size="small">Small</Button>
              <Button variant="primary" size="medium">Medium</Button>
              <Button variant="primary" size="large">Large</Button>
            </div>
          </div>

        </div>
      

        {/* Bloque de Tarjetas */}
          <div>
            <h3 className="text-[#002030] font-bold mb-6 text-xl">Tarjetas (Cards)</h3>
            <div className="flex flex-wrap gap-8 items-start">
              
              {/* Ejemplo 1: Tarjeta con Imagen (Producto) */}
              <Card
                imageSrc="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop"
                imageAlt="Reloj inteligente minimalista"
                title="Smartwatch v4"
                description="Experimenta el futuro en tu muñeca. Pantalla AMOLED, seguimiento de salud y batería de 14 días."
                footerAction={
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-extrabold text-[#002030]">$199.99</span>
                    <Button variant="primary" size="small">Comprar</Button>
                  </div>
                }
              />

              {/* Ejemplo 2: Tarjeta sin Imagen (Informativa) */}
              <Card
                title="Aviso Importante"
                description="Se ha programado un mantenimiento para el próximo domingo a las 02:00 AM. Agradecemos su comprensión."
                footerAction={
                  <Button variant="govco" size="medium" className="w-full">
                    Entendido
                  </Button>
                }
              />

            </div>
          </div>
      </div>

    </main>
  );
}