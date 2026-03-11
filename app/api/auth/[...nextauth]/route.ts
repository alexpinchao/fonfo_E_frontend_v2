import NextAuth from "next-auth";
import CredentialsProvider  from "next-auth/providers/credentials";

const handler = NextAuth ({
    providers: [
    // Agregamos un proveedor temporal vacío solo para que NextAuth no se queje
    // de que le faltan métodos de autenticación.
    CredentialsProvider({
      name: "Credentials",
      credentials: {},
      async authorize() {
        return null;
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    // Le decimos a NextAuth a dónde mandar al usuario si hay un error
    error: '/unauthorized', 
  }
})

export { handler as GET, handler as POST };