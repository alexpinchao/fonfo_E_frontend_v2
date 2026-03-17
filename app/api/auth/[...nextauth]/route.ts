import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credenciales",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" }
      },
      
      async authorize(credentials) {
        // 1. Demora simulada
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const emailCorrecto = "admin@fondoemprender.com";
        const passwordCorrecta = "123456";

        if (
          credentials?.email === emailCorrecto &&
          credentials?.password === passwordCorrecta
        ) {
          return { 
            id: "1", 
            name: "Administrador", 
            email: emailCorrecto, 
            role: "admin",
            token: "token-falso-123",
            // Simulamos que el backend también nos dio un token de refresco
            refreshToken: "refresh-token-falso-456" 
          };
        }

        return null;
      }
    })
  ],
  
  session: {
    strategy: "jwt",
    maxAge: 6  * 60, // 8 horas en segundos
  },

  callbacks: {
    async jwt({ token, user }) {
      // A. PRIMER LOGIN: Guardamos los datos iniciales
      if (user) {
        token.role = user.role; 
        token.backendToken = user.token; 
        // @ts-ignore - Ignoramos TS aquí por brevedad, asumiendo que user trae refreshToken
        token.refreshToken = user.refreshToken; 
        // Configuramos la expiración interna del token (ej. 8 horas)
        token.accessTokenExpires = Date.now() + (8 * 60 * 60 * 1000);
        return token;
      }

      // B. SESIÓN ACTIVA: Verificamos si el token aún no ha expirado
      if (Date.now() < (token.accessTokenExpires as number)) {
        return token; // Todo en orden, el usuario sigue navegando
      }

      // C. TOKEN EXPIRADO: Intentamos renovarlo con el Refresh Token
      try {
        console.log("El token expiró. Simulando petición de Refresh Token al backend...");
        
        // Aquí en el futuro harás: await fetchApi('/refresh-token', { body: token.refreshToken })
        
        return {
          ...token,
          // Extendemos la vida del token por 8 horas más
          accessTokenExpires: Date.now() + (8 * 60 * 60 * 1000), 
        };
      } catch (error) {
        // Si el backend rechaza el Refresh Token, marcamos un error
        console.error("Error al renovar el token");
        return { ...token, error: "RefreshAccessTokenError" };
      }
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
        session.backendToken = token.backendToken as string;
      }
      // Pasamos el error a la sesión para que el Frontend se entere y cierre la sesión
      // @ts-ignore
      session.error = token.error;
      return session;
    }
  },

  secret: process.env.NEXTAUTH_SECRET,
  
  pages: {
    signIn: '/login',         
    error: '/unauthorized',   
  }
});

export { handler as GET, handler as POST };