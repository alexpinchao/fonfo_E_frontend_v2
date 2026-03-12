import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

// 1. Extendemos los tipos base de NextAuth
declare module "next-auth" {
  
  // Le decimos que nuestro Usuario ahora tiene rol y token
  interface User extends DefaultUser {
    role?: string;
    token?: string;
  }

  // Le decimos que nuestra Sesión ahora expone el rol del usuario y el token del backend
  interface Session {
    user: {
      id?: string;
      role?: string;
    } & DefaultSession["user"];
    backendToken?: string;
  }
}

// 2. Extendemos los tipos del token JWT interno
declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    role?: string;
    backendToken?: string;
  }
}