// Obtenemos la URL base de las variables de entorno
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';

/**
 * 1. Función para unificar el parsing de JSON y validar la respuesta HTTP
 */

async function handleResponse<T>(response: Response): Promise<T> {
  // Verificamos si la respuesta es JSON
  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  // Si el status HTTP no es 2xx (ej. 404, 500, 403)
  if (!response.ok) {
    // Extraemos el mensaje de error del backend o usamos el texto por defecto
    const errorMessage = (data && data.message) || response.statusText || 'Error desconocido';
    
    // Lanzamos un error estándar que nuestra función handleError atrapará
    throw new Error(errorMessage);
  }

  // Si todo salió bien, retornamos la data tipada
  return data as T;
}

/**
 * 2. Función para unificar el manejo de errores
 */

function handleError(error: unknown):never {
  // Aquí puedes agregar herramientas de monitoreo en el futuro (ej. Sentry)
  const err = error instanceof Error ? error : new Error('Error de red');
  
  if (process.env.NODE_ENV === 'development') {
    console.error('[API Error]:', err.message);
  }
  
  // Relanzamos el error para que el componente que hizo la llamada lo maneje (ej. mostrando un <ErrorMessage />)
  throw err;
}

// Interfaz para extender las opciones nativas de fetch si lo necesitamos
interface FetchOptions extends RequestInit {
  // Puedes agregar custom props en el futuro
}

/**
 * 3. Función principal fetchApi
 */

export async function fetchApi<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  // Construimos la URL completa
  const url = `${API_URL}${endpoint}`;

  // 4. Implementar headers Content-Type por defecto, permitiendo sobreescribirlos
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const config: RequestInit = {
    ...options,
    headers,
  };

  // 5. Interceptores de Logging (Solo en desarrollo)

  if (process.env.NODE_ENV === 'development') {
    console.log(`[API Request] ${options.method || 'GET'} ${url}`);
    if (config.body) console.log(`Payload:`, config.body);
  }

  try {
    // Ejecutamos la petición nativa
    const response = await fetch(url, config);
    
    // Logging de la respuesta
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Response] Status: ${response.status} - ${url}`);
    }

    // Procesamos la respuesta
    return await handleResponse<T>(response);
  } catch (error) {
    // Procesamos el error
    handleError(error);
  }
}