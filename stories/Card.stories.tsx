import { Meta, StoryObj} from '@storybook/react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/ButtonInteracive';

const meta: Meta<typeof Card> = {
    title: 'Design System/Card',
    component: Card,
    tags: ['autodocs'],
    // Contenedor gris para que la tarjeta blanca destaque
    decorators: [
        (Story) => (
        <div className="p-10 bg-gray-50 min-h-[400px] flex justify-center items-start">
            <Story />
        </div>
        ),
    ],
};


export default meta;
type Story = StoryObj<typeof Card>;

// 1. Variante: Tarjeta de producto completa
export const ProductCard: Story = {
    name: 'Tarjeta de Producto',
    args: {
        imageSrc: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=400&auto=format&fit=crop',
        imageAlt: 'Reloj inteligente minimalista',
        title: 'Minimalist Smartwatch v4',
        description: 'Experimenta el futuro en tu muñeca. Pantalla AMOLED, seguimiento de salud avanzado y batería de 14 días. Diseñado para la eficiencia.',
        footerAction: (
        <div className="flex items-center justify-between gap-4">
            <span className="text-2xl font-extrabold text-[#002030]">$199.99</span>
            <Button variant="primary" size="small">Añadir al carrito</Button>
        </div>
        ),
    },
};

// 2. Variante: Tarjeta de información simple (sin imagen)
export const InfoCard: Story = {
  name: 'Tarjeta de Información',
  args: {
    title: 'Actualización del Sistema',
    description: 'Se ha programado un mantenimiento para el próximo domingo a las 02:00 AM. El servicio podría verse interrumpido durante 1 hora. Agradecemos su comprensión.',
    footerAction: (
      <Button variant="secondary" size="small" className="w-full">Entendido</Button>
    ),
  },
};