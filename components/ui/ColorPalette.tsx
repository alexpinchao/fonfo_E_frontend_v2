import React from 'react';

// 1. Definimos una interfaz mucho más detallada para cada color
export interface DetailedColorItem {
  semanticName: string; // Ej: "primary", "success"
  description: string;  // Ej: "lime", "celeste"
  hex: string;          // Ej: "#39A900"
  rgb: string;          // Ej: "rgb(57, 169, 0)"
  shade?: string;       // Ej: "500" (opcional)
  contrastWhite?: string; // Ej: "6.85 AAA" (opcional)
  contrastBlack?: string; // Ej: "3.07" (opcional)
}

export interface TypographyItem {
  name: string;
  weight: number;
  size: string;
}

export interface SpacingItem {
  name: string;
  value: string;
}

export interface ColorPaletteProps {
  // Ahora aceptamos un objeto con diferentes categorías de colores
  colors: {
    brand: DetailedColorItem[];
    feedback: DetailedColorItem[];
  };
  typography: TypographyItem[];
  spacing: SpacingItem[];
}

// 2. Componente interno para renderizar cada tarjeta de color individualmente
const ColorCard: React.FC<{ color: DetailedColorItem }> = ({ color }) => {
  return (
    <div style={{
      width: '320px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      fontFamily: 'Inter, sans-serif', // Asegúrate de tener una fuente similar cargada
      boxSizing: 'border-box',
    }}>
      {/* Nombres */}
      <h3 style={{ margin: '0 0 8px 0', fontSize: '28px', fontWeight: 800, color: '#000' }}>
        {color.semanticName}
      </h3>
      <p style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: 500, color: '#000' }}>
        {color.description}
      </p>

      {/* Bloque de Color y Detalles */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        {/* Muestra de color grande con badges de contraste */}
        <div style={{
          flex: '0 0 160px',
          height: '80px',
          backgroundColor: color.hex,
          borderRadius: '12px',
          position: 'relative',
          padding: '8px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          gap: '4px'
        }}>
          {/* Badge Contraste Blanco (AAA) */}
          {color.contrastWhite && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#fff',
              padding: '2px 8px',
              borderRadius: '20px',
              width: 'fit-content'
            }}>
              <span style={{ fontSize: '12px', fontWeight: 600 }}>
                {color.contrastWhite}
              </span>
            </div>
          )}
          {/* Badge Contraste Negro */}
          {color.contrastBlack && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#000',
              color: '#fff',
              padding: '2px 8px',
              borderRadius: '20px',
              width: 'fit-content'
            }}>
              <span style={{ fontSize: '12px', fontWeight: 600 }}>
                {color.contrastBlack}
              </span>
            </div>
          )}
        </div>

        {/* Valores técnicos */}
        <div style={{ flex: 1, color: '#666', fontSize: '14px', lineHeight: '1.4' }}>
          <p style={{ margin: 0, fontWeight: 700, color: '#333' }}>
            {color.shade}
          </p>
          <p style={{ margin: 0 }}>
            {color.hex}
          </p>
          <p style={{ margin: 0 }}>
            {color.rgb}
          </p>
        </div>
      </div>
    </div>
  );
};

// Componente principal que organiza las secciones
export const ColorPalette: React.FC<ColorPaletteProps> = ({ colors, typography, spacing }) => {
  return (
    <div style={{ padding: '40px', backgroundColor: '#F8F9FA' }}>

      {/* Sección de Colores */}
      <h1 style={{ marginBottom: '40px' }}>Sistema de Colores</h1>

      {/* Categoría: Brand */}
      <h2 style={{ fontSize: '18px', color: '#888', fontWeight: 400, marginBottom: '24px' }}>
        Semantics/color/brand
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '60px' }}>
        {colors.brand.map((color, index) => (
          <ColorCard key={`brand-${index}`} color={color} />
        ))}
      </div>

      {/* Categoría: Feedback */}
      <h2 style={{ fontSize: '18px', color: '#888', fontWeight: 400, marginBottom: '24px' }}>
        Semantics/color/feedback
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '60px' }}>
        {colors.feedback.map((color, index) => (
          <ColorCard key={`feedback-${index}`} color={color} />
        ))}
      </div>

      {/* Mantendremos las secciones de tipografía y espaciado simples,
          centrándonos en el diseño de tarjetas de color solicitado */}
      <h2 style={{ fontSize: '18px', color: '#B0B0B0', fontWeight: 400, marginBottom: '24px', marginTop: '60px' }}>
        Typography
      </h2>

      {/* Tarjeta contenedora de las tipografías */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '48px', // Padding amplio como en la imagen
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px', // Espaciado vertical entre cada texto
        width: 'fit-content',
        minWidth: '350px'
      }}>
        {typography.map((type, index) => (
          <div key={index}>
            {/* Renderizamos el texto usando exactamente las propiedades de tamaño y peso, y el color oscuro #002030 */}
            <span style={{
              fontSize: type.size,
              fontWeight: type.weight,
              color: '#002030', // Azul oscuro (Cerulean-blue de tu paleta)
              margin: 0,
              lineHeight: 1
            }}>
              {type.name}
            </span>
          </div>
        ))}
      </div>


      {/* --- NUEVA SECCIÓN DE ESPACIADO --- */}
      <h2 style={{ fontSize: '18px', color: '#B0B0B0', fontWeight: 400, marginBottom: '24px', marginTop: '60px' }}>
        Spacing
      </h2>

      {/* Tarjeta contenedora de los espaciados */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '48px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px', // Separación entre cada fila de espaciado
        width: 'fit-content',
        minWidth: '350px'
      }}>
        {spacing.map((space, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {/* Nombre del espaciado */}
            <div style={{ width: '150px', fontSize: '16px', fontWeight: 700, color: '#002030' }}>
              {space.name}
            </div>

            {/* Valor en píxeles */}
            <div style={{ width: '60px', fontSize: '14px', color: '#666', fontFamily: 'monospace' }}>
              {space.value}
            </div>

            {/* Representación visual (un cuadro con el tamaño exacto) */}
            <div style={{
              width: space.value,
              height: space.value,
              backgroundColor: '#00CCCC', // Usamos el color celeste (secondary) de tu paleta
              borderRadius: '4px',
              opacity: 0.8
            }} />
          </div>
        ))}
      </div>
      {/* ... (puedes mantener el código de renderizado anterior aquí para tipografía y espaciado) */}
    </div>
  );
};