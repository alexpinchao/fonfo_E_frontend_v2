"use client";

import React, {useState} from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/ButtonInteracive";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function LoginPage(){
    const router = useRouter();
    // Estados para guardar lo que el usuario escribe y controlar la UI
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    setIsLoading(true);
    setError('');

    try {
      // Usamos la función signIn de NextAuth, pasándole nuestras credenciales
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false, // Importante: manejamos la redirección nosotros mismos
      });

      if (result?.error) {
        // Si las credenciales son incorrectas
        setError('Correo o contraseña incorrectos');
        setIsLoading(false);
      } else {
        // Si todo sale bien, lo mandamos al panel de administración (o al inicio)
        router.push('/admin');
      }
    } catch (err) {
      setError('Ocurrió un error inesperado');
      setIsLoading(false);
    }
};

return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-[#002030]">Iniciar Sesión</h1>
          <p className="text-gray-500 mt-2">Ingresa tus credenciales para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Campo de Correo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
              placeholder="admin@fondoeducar.com"
            />
          </div>

          {/* Campo de Contraseña */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* Mensaje de Error (si existe) */}
          {error && (
            <div className="p-3 bg-feedback-danger/10 text-feedback-danger text-sm rounded-lg text-center font-medium">
              {error}
            </div>
          )}

          {/* Botón de Enviar (Aquí usamos el Spinner) */}
          <Button 
            type = "submit"
            variant="primary" 
            size="large" 
            className="w-full flex justify-center items-center gap-2"
            disabled={isLoading} // Deshabilitamos el botón mientras carga
          >
            {isLoading ? (
              <>
                {/* Mostramos el spinner blanquito pequeño */}
                <LoadingSpinner size="medium" color="white" />
                <span>Verificando...</span>
              </>
            ) : (
              'Ingresar'
            )}
          </Button>
          
        </form>
      </div>
    </div>
);
}