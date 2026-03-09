import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** El estilo visual del botón */
  variant?: 'primary' | 'secondary' | 'danger' | 'govco';
  /** El tamaño del botón */
  size?: 'small' | 'medium' | 'large';
  /** Texto del botón */
  children: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  size = 'medium',
  children,
  className = '',
  ...props
}: ButtonProps) => {
  // Clases base compartidas por todos los botones
  const baseClasses = "font-bold rounded-lg transition-all duration-200 active:scale-95 flex items-center justify-center";
  
  // Clases dinámicas según la variante usando colores de Tailwind v4
  const variantClasses = {
    primary: "bg-brand-primary text-white hover:opacity-90",
    secondary: "bg-brand-tertiary text-white hover:opacity-90",
    danger: "bg-feedback-danger text-white hover:opacity-90",
    govco: "bg-brand-govco text-white hover:opacity-90"
  };

  // Clases dinámicas para el tamaño
  const sizeClasses = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
  };

  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};