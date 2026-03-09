import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/ui/ButtonInteracive';

const meta: Meta<typeof Button> = {
  title: 'Design System/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger'],
    },
    size: {
      control: 'radio',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Historia para el botón principal (usa color lime)
export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    children: 'Botón Principal',
  },
};

// Historia para el botón secundario (usa color cerulean-blue)
export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'medium',
    children: 'Botón Secundario',
  },
};

// Historia para acciones destructivas (usa color danger)
export const Danger: Story = {
  args: {
    variant: 'danger',
    size: 'medium',
    children: 'Eliminar Registro',
  },
};