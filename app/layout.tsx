import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { SkipToContent } from "@/components/ui/SkipToContent";
import React from "react";
import { Header } from "@/components/layout/Header";
import { AuthProvider } from "@/components/providers/AuthProvider";

// 1. configuracion de fuentes
const inter = Inter({
  subsets:["latin"],
  variable: "--font-inter",
  display: "swap", //mejorar rendimiento de carga
})

//2.configuracion de metadatos dinamicos
export const metadata: Metadata = {
  title: {
    template: "%s | Fondo Emprender", // Permite títulos dinámicos como "Becas | Fondo Emprender"
    default: "Fondo Emprender - Construyendo tu futuro", // Título si la página no define uno
  },
  description: "El Fondo Emprender del SENA impulsa la c​reación de empresas y la generaci​ón de empleo en Colombia mediante la financiación de capital semilla, el cual es condonable al cumplir las metas establecidas en el plan de negocio.",
  keywords: ["educación", "empresa", "créditos", "colombia", "capital"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children : React.ReactNode;
}>){
  return (
    //3. Estructura HTML semantica y lenguaje
    <html lang="es" className={`${inter.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
        
        {/* Enlace de accesibilidad como primer elemento del body */}
        <SkipToContent />

        {/* Aquí va <Header /> del compa */}
        <Header />

        {/* 4. Contenedor principal con el ID para el SkipToContent */}
        <main id="main-content" className="flex-grow flex flex-col">
          <AuthProvider>
          {children}
          </AuthProvider>
        </main>

        {/* Aquí va <Footer /> del otro compa*/}

      </body>
    </html>
  );
}

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: " FONDO EMPRENDER",
//   description: "El Fondo Emprender es un fondo de capital semilla, creado por el Gobierno Nacional de Colombia y administrado por el SENA, diseñado para financiar proyectos empresariales innovadores, sostenibles y con alto impacto generador de empleo. Ofrece recursos condonables (reembolsables solo si no se cumplen metas) a través de convocatorias públicas para emprendedores",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }
