import { fetchApi } from "../lib/api";

// Creamos una interfaz para decirle a TypeScript qué forma tiene la respuesta
interface HealthCheckResponse {
  module: string;
  status: string;
  framework: string;
}

export default async function TestPage() {
  try {
    // Usamos nuestra nueva función. Nota cómo le pasamos el tipo <HealthCheckResponse>
    const data = await fetchApi<HealthCheckResponse>('/api/health', {
      method: 'GET',
      // Si quisieras evitar el caché en Next.js App Router:
      // cache: 'no-store' 
    });

    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-green-600">¡Conexión Exitosa!</h1>
        <p>El backend respondió con estado: {data.status} (module{data.module}) (module{data.framework})</p>
      </div>
    );
  } catch (error: any) {
    return (
      <div className="p-10 text-center text-red-600 font-bold">
        Error conectando al backend: {error.message}
      </div>
    );
  }
}