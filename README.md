## 🛑 Guía de Uso: React Suspense y Skeletons

En el portal de Fondo Emprender, se usa el patrón de **Streaming con React Suspense** nativo de Next.js App Router para el manejo de carga de datos.

### ¿Cómo funciona?
1. Dividimos la página en componentes independientes (`HeroSection`, `NewsSection`).
2. Cada componente realiza su propio *data fetching* de forma asíncrona (`async/await`).
3. Envolvemos la invocación del componente con `<Suspense fallback={<ComponenteSkeleton />}>`.

### Beneficios para el equipo:
- **Carga Progresiva:** Si la API de noticias tarda 5 segundos, el Hero no se bloquea. El usuario ve el Hero inmediatamente mientras las noticias muestran el esqueleto.
- **Cero CLS:** los skeletons están diseñados con medidas exactas (ej. `aspect-video`, altos fijos) para que la UI no salte cuando los datos finalmente se renderizan(toca revisar medidas reales).
- **DX (Developer Experience):** Evitamos llenar el código de variables de estado `const [isLoading, setIsLoading] = useState(true)`. Next.js maneja la transición de servidor a cliente automáticamente.