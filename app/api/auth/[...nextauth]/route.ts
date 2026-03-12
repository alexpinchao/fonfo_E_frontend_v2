import NextAuth from "next-auth";
import CredentialsProvider  from "next-auth/providers/credentials";

const handler = NextAuth ({
    providers: [
    // Agregamos un proveedor temporal vacío solo para que NextAuth no se queje
    // de que le faltan métodos de autenticación.
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" }
      },
      // La función authorize simula nuestro backend temporalmente
      async authorize(credentials) {
        // 1. Simulamos una demora de red de 2 segundos.
        // ¡Esto nos permite ver el LoadingSpinner girando en el botón!
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // 2. Quemamos (mockeamos) las credenciales correctas para pruebas
        const emailCorrecto = "admin@fondoemprender.com";
        const passwordCorrecta = "123456";

        // 3. Verificamos si lo que escribió el usuario coincide
        if (
          credentials?.email === emailCorrecto &&
          credentials?.password === passwordCorrecta
        ) {
          // ÉXITO: Retornamos un usuario falso con rol de administrador
          // Esto le dice a NextAuth: "Déjalo pasar y crea la sesión"
          return { 
            id: "1", 
            name: "Administrador", 
            email: emailCorrecto, 
            role: "admin",
            token: "token-falso-123" 
          };
        }
        // ERROR: Si escriben cualquier otra cosa, retornamos null.
        // Esto le dice a NextAuth que la autenticación falló, disparando el mensaje rojo.
        return null;
      }
    }),
  ],

  // Callbacks para guardar el rol en la sesión y que el middleware lo pueda leer
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role; 
        token.backendToken = user.token; 
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.backendToken = token.backendToken as string;
      }
      return session;
    }
  },

  //llave secreta (leída del archivo .env.local)
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    // Le decimos a NextAuth a dónde mandar al usuario si hay un error
    signIn: '/login',         // Para que NextAuth use tu propio formulario
    error: '/unauthorized',   // Para que NextAuth envíe aquí los errores de configuración o acceso
  }
});

export { handler as GET, handler as POST };