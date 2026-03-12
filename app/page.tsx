import React, { Suspense } from 'react';
import { ColorPalette } from '../components/ui/ColorPalette';

import { Button } from '../components/ui/ButtonInteracive'; // <-- ¡Importamos nuestro nuevo botón!
import { Card } from '@/components/ui/Card';


import { HeroSkeleton } from '@/components/sections/HeroSkeleton';
import { NewsSkeleton } from '@/components/sections/NewsSkeleton';

//esto es para error y reintento
import { revalidatePath } from 'next/cache';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

import { fetchApi } from './lib/api';

// 1. SIMULAMOS UN COMPONENTE ASÍNCRONO PARA EL HERO (Tarda 3.5 segundos en cargar)
async function HeroSection() {

  try{
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulamos que la petición falla el 50% de las veces para poder ver el error
    const hasError = Math.random() > 0.5; 
    if (hasError) throw new Error("No pudimos cargar la información del banner principal.");

  return (
    <section className="w-full max-w-7xl mx-auto px-6 mt-8">
      <div className="w-full h-[400px] md:h-[500px] bg-brand-govco rounded-3xl flex flex-col justify-center px-8 md:px-16 text-white shadow-lg">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Impulsa tu futuro con<br/>Fondo Emprender</h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl opacity-90">Descubre becas y créditos educativos diseñados para transformar tu carrera profesional.</p>
        <button className="bg-brand-primary text-white font-bold py-3 px-8 rounded-lg w-fit hover:bg-opacity-90 transition-all">Ver Programas</button>
      </div>
    </section>
  );
} catch (error: any){
  // Server Action para reintentar (Recarga los datos de esta ruta en el servidor)
    const retryAction = async () => {
      "use server";
      revalidatePath("/");
    };

    return (
      <section className="w-full max-w-7xl mx-auto px-6 mt-8">
        <ErrorMessage message={error.message} onRetry={retryAction} />
      </section>
    );
  }
}

// 2. SIMULAMOS UN COMPONENTE ASÍNCRONO PARA LAS NOTICIAS (Tarda 5 segundos)
async function NewsSection() {

  try {
    await new Promise((resolve) => setTimeout(resolve, 3500));

    const hasError = Math.random() > 0.5;
    if (hasError) throw new Error("Error de conexión al cargar las últimas noticias de Fondo Emprender.");

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 w-full">
      <h2 className="text-3xl font-extrabold text-[#002030] mb-10">Últimas Noticias</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-[#002030] mb-3">Convocatoria {i}</h3>
            <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Se ha abierto una nueva oportunidad para estudiantes.</p>
          </div>
        ))}
      </div>
    </section>
  );
}catch (error: any ){
  const retryAction = async () => {
      "use server";
      revalidatePath("/");
    };

    return (
      <section className="max-w-7xl mx-auto px-6 py-16 w-full">
        <ErrorMessage message={error.message} onRetry={retryAction} />
      </section>
    );
  }
}

// 3. PÁGINA PRINCIPAL
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Envolvemos la sección Hero real en Suspense. 
          Mientras carga, muestra HeroSkeleton */}
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      {/* Envolvemos la sección de Noticias en otro Suspense independiente. 
          Esto permite que el Hero se muestre primero sin esperar a las noticias */}
      <Suspense fallback={<NewsSkeleton />}>
        <NewsSection />
      </Suspense>

    </div>
  );
}

// Creamos una interfaz para decirle a TypeScript qué forma tiene la respuesta
interface HealthCheckResponse {
  status: string;
  version: string;
}

// export default async function TestPage() {
//   try {
//     // Usamos nuestra nueva función. Nota cómo le pasamos el tipo <HealthCheckResponse>
//     const data = await fetchApi<HealthCheckResponse>('/health', {
//       method: 'GET',
//       // Si quisieras evitar el caché en Next.js App Router:
//       // cache: 'no-store' 
//     });

//     return (
//       <div className="p-10 text-center">
//         <h1 className="text-2xl font-bold text-green-600">¡Conexión Exitosa!</h1>
//         <p>El backend respondió con estado: {data.status} (v{data.version})</p>
//       </div>
//     );
//   } catch (error: any) {
//     return (
//       <div className="p-10 text-center text-red-600 font-bold">
//         Error conectando al backend: {error.message}
//       </div>
//     );
//   }
// }
// export default function Home() {
//   // 1. Datos de Colores (Brand y Feedback)
//   const projectColors = {
//     brand: [
//       { semanticName: 'primary', description: 'lime', hex: '#39A900', rgb: 'rgb(57, 169, 0)', shade: '500', contrastWhite: '6.85 AAA', contrastBlack: '3.07' },
//       { semanticName: 'secondary', description: 'celeste', hex: '#00CCCC', rgb: 'rgb(0, 204, 204)', shade: '500', contrastWhite: '3.08 AAA', contrastBlack: '6.84' },
//       { semanticName: 'tertiary', description: 'cerulean-blue', hex: '#002030', rgb: 'rgb(0, 32, 48)', shade: '800', contrastWhite: '17.38 AAA', contrastBlack: '1.20' },
//       { semanticName: 'corporate', description: 'green', hex: '#007832', rgb: 'rgb(0, 120, 50)', shade: '500', contrastWhite: '5.60 AAA', contrastBlack: '3.75' },
//       { semanticName: 'gov.co', description: 'azul cobalt', hex: '#004884', rgb: 'rgb(0, 72, 132)', shade: '500', contrastWhite: '8.84 AAA', contrastBlack: '2.37' },
//     ],
//     feedback: [
//       { semanticName: 'success', description: 'lime', hex: '#39A900', rgb: 'rgb(57, 169, 0)', shade: '500', contrastWhite: '6.85 AAA', contrastBlack: '3.07' },
//       { semanticName: 'danger', description: 'Red', hex: '#FF1F1F', rgb: 'rgb(255, 31, 31)', shade: '500', contrastWhite: '3.81 AA', contrastBlack: '5.47' },
//       { semanticName: 'warning', description: 'yellowrange', hex: '#FDC300', rgb: 'rgb(253, 195, 0)', shade: '500', contrastWhite: '1.87', contrastBlack: '10.90 AAA' },
//       { semanticName: 'info', description: 'celeste', hex: '#00CCCC', rgb: 'rgb(0, 204, 204)', shade: '500', contrastWhite: '3.08 AAA', contrastBlack: '6.84' },
//     ],
//   };

//   // 2. Datos de Tipografía
//   const projectTypography = [
//     { name: 'Heading / 1', weight: 800, size: '48px' },
//     { name: 'Heading / 2', weight: 800, size: '36px' },
//     { name: 'Heading / 3', weight: 700, size: '24px' },
//     { name: 'Heading / 4', weight: 700, size: '20px' },
//     { name: 'Body / Large', weight: 400, size: '18px' },
//     { name: 'Body / Base', weight: 400, size: '16px' },
//     { name: 'Body / Small', weight: 400, size: '14px' },
//     { name: 'Label / Large', weight: 700, size: '18px' },
//     { name: 'Label / Base', weight: 700, size: '16px' },
//     { name: 'Label / Small', weight: 700, size: '14px' },
//   ];

//   // 3. Datos de Espaciado (Escala de 8px)
//   const projectSpacing = [
//     { name: 'Small (Pequeño)', value: '8px' },
//     { name: 'Medium (Mediano)', value: '16px' },
//     { name: 'Large (Grande)', value: '32px' },
//     { name: 'X-Large (Extra Grande)', value: '48px' },
//   ];

//   // 4. Renderizado de la página
//   return (
//     <main style={{ minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      
//       {/* Cabecera de la página */}
//       <div style={{ padding: '32px 40px', backgroundColor: '#ffffff', borderBottom: '1px solid #E0E0E0' }}>
//         <h1 style={{ margin: 0, fontFamily: 'Inter, sans-serif', color: '#002030', fontSize: '32px', fontWeight: 800 }}>
//           Mi Sistema de Diseño Global
//         </h1>
//         <p style={{ margin: '8px 0 0 0', color: '#666', fontFamily: 'Inter, sans-serif', fontSize: '16px' }}>
//           Entorno de Next.js — Puerto 3000
//         </p>
//       </div>
      
//       {/* Inserción del componente principal */}
//       <ColorPalette 
//         colors={projectColors} 
//         typography={projectTypography} 
//         spacing={projectSpacing} 
//       />
      

//       {/* --- NUEVA SECCIÓN: PRUEBA DE COMPONENTES INTERACTIVOS --- */}
//       <div className="px-10 mt-12">
//         <h2 className="text-xl text-gray-400 font-normal mb-8 uppercase tracking-wider">
//           Componentes Interactivos
//         </h2>
        
//         <div className="bg-white p-12 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col gap-10 w-fit">
          
//           {/* Fila 1: Variantes de Botones */}
//           <div>
//             <h3 className="text-[#002030] font-bold mb-4">Variantes</h3>
//             <div className="flex items-center gap-6">
//               <Button variant="primary">Primary Button</Button>
//               <Button variant="secondary">Secondary Button</Button>
//               <Button variant="danger">Danger Button</Button>
//               <Button variant="govco">Govco Button</Button>
//             </div>
//           </div>

//           {/* Fila 2: Tamaños de Botones */}
//           <div>
//             <h3 className="text-[#002030] font-bold mb-4">Tamaños (Primary)</h3>
//             <div className="flex items-center gap-6">
//               <Button variant="primary" size="small">Small</Button>
//               <Button variant="primary" size="medium">Medium</Button>
//               <Button variant="primary" size="large">Large</Button>
//             </div>
//           </div>

//         </div>
      

//         {/* Bloque de Tarjetas */}
//           <div>
//             <h3 className="text-[#002030] font-bold mb-6 text-xl">Tarjetas (Cards)</h3>
//             <div className="flex flex-wrap gap-8 items-start">
              
//               {/* Ejemplo 1: Tarjeta con Imagen (Producto) */}
//               <Card
//                 imageSrc="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop"
//                 imageAlt="Reloj inteligente minimalista"
//                 title="Smartwatch v4"
//                 description="Experimenta el futuro en tu muñeca. Pantalla AMOLED, seguimiento de salud y batería de 14 días."
//                 footerAction={
//                   <div className="flex items-center justify-between gap-4">
//                     <span className="text-2xl font-extrabold text-[#002030]">$199.99</span>
//                     <Button variant="primary" size="small">Comprar</Button>
//                   </div>
//                 }
//               />

//               {/* Ejemplo 2: Tarjeta sin Imagen (Informativa) */}
//               <Card
//                 title="Aviso Importante"
//                 description="Se ha programado un mantenimiento para el próximo domingo a las 02:00 AM. Agradecemos su comprensión."
//                 footerAction={
//                   <Button variant="govco" size="medium" className="w-full">
//                     Entendido
//                   </Button>
//                 }
//               />

//             </div>
//           </div>
//       </div>

//     </main>
//   );
// }