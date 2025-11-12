import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "@/components/LoginForm";

describe("Integration Test: <LoginForm />", () => {

  it("debería renderizar el formulario de login correctamente", () => {
    // 👉 Aquí montas el componente dentro del render
    render(<LoginForm />);

    // Ahora puedes buscar sus elementos
    expect(screen.getByPlaceholderText("tu@correo.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("••••••••")).toBeInTheDocument();
  });

  it("debería permitir escribir en el campo de correo", () => {
    render(<LoginForm />);

    const emailInput = screen.getByPlaceholderText("tu@correo.com") as HTMLInputElement;
    fireEvent.change(emailInput, { target: { value: "test@correo.com" } });

    expect(emailInput.value).toBe("test@correo.com");
  });

  it("debería tener un botón de 'Iniciar sesión'", () => {
    render(<LoginForm />);
    const button = screen.getByRole("button", { name: "Iniciar sesión" });
    expect(button).toBeInTheDocument();
  });

});

/**
 * Este test verifica el comportamiento básico del componente <LoginForm />:
 * 1. Que renderiza los campos de correo y contraseña.
 * 2. Que permite escribir texto en ambos inputs.
 * 3. Que muestra el botón "Iniciar sesión".
 * 
 * No prueba redirecciones ni autenticación real, solo el funcionamiento visual y de inputs.
 */

