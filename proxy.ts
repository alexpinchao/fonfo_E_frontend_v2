import {withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// withAuth envuelve el middleware para asegurar que haya un token de sesión
export default withAuth(
    function middleware(req){
// Obtenemos la ruta a la que el usuario intenta acceder
    const pathname = req.nextUrl.pathname;

    // Obtenemos el rol del usuario desde el token de NextAuth
    const userRole = req.nextauth.token?.role; 

    // Si intenta acceder a cualquier ruta que empiece con /admin...
    // if (pathname.startsWith("/admin")) {
    //   // ...y su rol NO es admin, lo redirigimos a nuestra nueva página
    //   if (userRole !== "admin") {
    //     const url = new URL("/unauthorized", req.url);
    //     return NextResponse.redirect(url);
    //   }
    // }

    //nueva forma porque la otra protegia toda las vistas
    // Si intenta entrar a /admin y no es admin, se manda a unauthorized
    if (pathname.startsWith("/admin") && userRole !== "admin") {
      const url = new URL("/unauthorized", req.url);
      return NextResponse.redirect(url);
    }

    // Si todo está bien, se deja pasar
    return NextResponse.next();
    },
    {
        callbacks: {
      // Esta función decide si el middleware se ejecuta. 
      // Retornar true significa que cualquiera que tenga un token válido pasa a la validación de arriba.
      authorized: ({ token }) => !!token, 
    },
  }
);

//  PARTE CRÍTICA QUE FALTA
export const config = {
  // El matcher define qué rutas pasan por este middleware de seguridad.
  // Al poner solo "/admin/:path*", dejamos que /unauthorized, / y /login sean públicas.
  matcher: ["/admin/:path*"],
};