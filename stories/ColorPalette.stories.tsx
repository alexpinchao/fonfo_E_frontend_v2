import type { Meta, StoryObj } from '@storybook/react';
import { ColorPalette } from '@/components/ui/ColorPalette';

const meta: Meta<typeof ColorPalette> = {
  title: 'Design System/ColorPalette',
  component: ColorPalette,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ColorPalette>;

export const ProfessionalTheme: Story = {
  name: 'Tema Profesional (Datos Reales)',
  args: {
    colors: {
      "brand": [{
        "semanticName": "soy un cacagate",
        "description": "lime",
        "hex": "#39A900",
        "rgb": "rgb(58, 169, 0)",
        "shade": "500",
        "contrastWhite": "6.85 AAA",
        "contrastBlack": "3.07"
      }, {
        "semanticName": "secondary",
        "description": "celeste",
        "hex": "#00CCCC",
        "rgb": "rgb(0, 204, 204)",
        "shade": "500",
        "contrastWhite": "3.08 AAA",
        "contrastBlack": "6.84"
      }, {
        "semanticName": "tertiary",
        "description": "cerulean-blue",
        "hex": "#002030",
        "rgb": "rgb(0, 32, 48)",
        "shade": "800",
        "contrastWhite": "17.38 AAA",
        "contrastBlack": "1.20"
      }, {
        "semanticName": "corporate",
        "description": "green",
        "hex": "#007832",
        "rgb": "rgb(0, 120, 50)",
        "shade": "500",
        "contrastWhite": "5.60 AAA",
        "contrastBlack": "3.75"
      }, {
        "semanticName": "gov.co",
        "description": "azul cobalt",
        "hex": "#004884",
        "rgb": "rgb(0, 72, 132)",
        "shade": "500",
        "contrastWhite": "8.84 AAA",
        "contrastBlack": "2.37"
      }],

      "feedback": [{
        "semanticName": "success",
        "description": "lime",
        "hex": "#39A900",
        "rgb": "rgb(57, 169, 0)",
        "shade": "500",
        "contrastWhite": "6.85 AAA",
        "contrastBlack": "3.07"
      }, {
        "semanticName": "danger",
        "description": "Red",
        "hex": "#FF1F1F",
        "rgb": "rgb(255, 31, 31)",
        "shade": "500",
        "contrastWhite": "3.81 AA",
        "contrastBlack": "5.47"
      }, {
        "semanticName": "warning",
        "description": "yellowrange",
        "hex": "#FDC300",
        "rgb": "rgb(253, 195, 0)",
        "shade": "500",
        "contrastWhite": "1.87",
        "contrastBlack": "10.90 AAA"
      }, {
        "semanticName": "info",
        "description": "celeste",
        "hex": "#00CCCC",
        "rgb": "rgb(0, 204, 204)",
        "shade": "500",
        "contrastWhite": "3.08 AAA",
        "contrastBlack": "6.84"
      }]
    },
    // Mantendremos datos básicos para tipografía y espaciado
    typography: [
      { name: 'Heading / 1', weight: 800, size: '48px' }, // Muy grande y extra negrita
      { name: 'Heading / 2', weight: 800, size: '36px' }, // Grande y extra negrita
      { name: 'Heading / 3', weight: 700, size: '24px' }, // Negrita estándar
      { name: 'Heading / 4', weight: 700, size: '20px' }, // Negrita un poco más pequeña

      { name: 'Body / Large', weight: 400, size: '18px' }, // Cuerpo grande normal
      { name: 'Body / Base', weight: 400, size: '16px' },  // Cuerpo base normal
      { name: 'Body / Small', weight: 400, size: '14px' },  // Cuerpo pequeño normal

      { name: 'Label / Large', weight: 700, size: '18px' }, // Etiqueta grande negrita
      { name: 'Label / Base', weight: 700, size: '16px' },  // Etiqueta base negrita
      { name: 'Label / Small', weight: 700, size: '14px' },  // Etiqueta pequeña negrita
    ],
    spacing: [
      { name: 'Small (Pequeño)', value: '8px' },
      { name: 'Medium (Mediano)', value: '16px' },
      { name: 'Large (Grande)', value: '32px' },
      { name: 'X-Large (Extra Grande)', value: '48px' }, // Te agrego uno extra para que notes más el contraste
    ],
  },
};