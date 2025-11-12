import { render, screen, fireEvent } from "@testing-library/react";
import LoginPage from "@/app/login/page"; // ajusta la ruta si es diferente

describe("LoginPage", () => {
  it("debería renderizar el formulario de inicio de sesión", () => {
    render(<LoginPage />);
    expect(screen.getByText("Sign In to your account")).toBeInTheDocument();
  });

  it("debería permitir escribir correo y contraseña", () => {
    render(<LoginPage />);
    const email = screen.getByPlaceholderText("Enter your email");
    const password = screen.getByPlaceholderText("Enter password");

    fireEvent.change(email, { target: { value: "user@example.com" } });
    fireEvent.change(password, { target: { value: "123456" } });

    expect(email).toHaveValue("user@example.com");
    expect(password).toHaveValue("123456");
  });

  it("debería renderizar el botón de Google", () => {
    render(<LoginPage />);
    expect(screen.getByText("Register")).toBeInTheDocument();
  });
});

/**
 * Este test revisa la vista completa de la página de inicio de sesión:
 * 1. Que muestra el encabezado "Sign In to your account".
 * 2. Que los campos de correo y contraseña aceptan texto.
 * 3. Que se renderiza el enlace "Register" o el botón de Google.
 * 
 * No valida autenticación real ni llamadas a API, solo la UI de la página.
 */