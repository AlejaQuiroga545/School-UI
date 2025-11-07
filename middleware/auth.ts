// middleware/auth.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Lista de rutas protegidas
const protectedRoutes = ["/dashboard"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Si la ruta no está protegida, dejar pasar
  if (!protectedRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Aquí podrías validar sesión, token, o cookie
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// 👇 Importante para Next 16
export const config = {
  matcher: ["/dashboard/:path*"], // Rutas donde aplicará
};