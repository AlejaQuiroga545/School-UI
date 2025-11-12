import { NextRequest } from "next/server";
import { middleware } from "@/middleware/auth";

describe("Auth Middleware", () => {
  it("debería dejar pasar rutas no protegidas", () => {
    const request = new NextRequest("http://localhost/login");
    const response = middleware(request);
    expect(response.status).toBe(200); // NextResponse.next()
  });

  it("debería redirigir si no hay token en una ruta protegida", () => {
    const request = new NextRequest("http://localhost/dashboard");
    const response = middleware(request);
    expect(response.headers.get("location")).toContain("/login");
  });

  it("debería permitir acceso si hay un token", () => {
    const request = new NextRequest("http://localhost/dashboard", {
      headers: { cookie: "auth_token=12345" },
    });
    const response = middleware(request);
    expect(response.status).toBe(200); // pasa correctamente
  });
});

/**
 * Este test verifica el comportamiento del middleware de autenticación:
 * 1. Que deja pasar rutas no protegidas (por ejemplo, /login).
 * 2. Que redirige a /login si se intenta acceder a /dashboard sin token.
 * 3. Que permite el acceso si existe un token en las cookies.
 * 
 * No prueba el login en sí, solo la lógica de redirección del middleware.
 */
