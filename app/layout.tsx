import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AQUI VA NUESTRO TITULO DE FONDO EMPRENDER",
  description: "El Fondo Emprender es un fondo de capital semilla, creado por el Gobierno Nacional de Colombia y administrado por el SENA, diseñado para financiar proyectos empresariales innovadores, sostenibles y con alto impacto generador de empleo. Ofrece recursos condonables (reembolsables solo si no se cumplen metas) a través de convocatorias públicas para emprendedores",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
