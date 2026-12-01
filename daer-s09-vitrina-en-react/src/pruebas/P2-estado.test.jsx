// Parte 2 — El estado: la Vitrina (borrar y buscar). NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { Vitrina } from "@vitrina";
import { productos } from "../datos/productos.js";
import { version } from "./ayuda.js";

// Cada prueba recibe su propia copia de los datos, para que una no ensucie a la siguiente.
const copia = () => productos.map((p) => ({ ...p }));
const contador = () => screen.getByRole("status");
const buscar = () => screen.getByRole("searchbox", { name: "Buscar" });

describe(`[${version}] Parte 2 · el estado`, () => {
  test("muestra todos los productos y el contador", () => {
    render(<Vitrina productosIniciales={copia()} />);
    expect(screen.getByRole("heading", { name: "Vitrina" })).toBeInTheDocument();
    expect(contador()).toHaveTextContent("Mostrando 10 de 10 productos");
    expect(screen.getAllByRole("button", { name: /^Borrar / })).toHaveLength(10);
  });

  test("Borrar quita la fila de la pantalla y actualiza el contador", async () => {
    render(<Vitrina productosIniciales={copia()} />);
    await userEvent.click(screen.getByRole("button", { name: "Borrar Chizito" }));
    expect(screen.queryByText("Chizito")).not.toBeInTheDocument();
    expect(contador()).toHaveTextContent("Mostrando 9 de 9 productos");
  });

  test("Borrar no modifica la lista que recibió la Vitrina", async () => {
    const iniciales = copia();
    render(<Vitrina productosIniciales={iniciales} />);
    await userEvent.click(screen.getByRole("button", { name: "Borrar Fanta 500ml" }));
    expect(iniciales).toHaveLength(10);
    expect(iniciales[0].nombre).toBe("Fanta 500ml");
  });

  test("buscar no distingue mayúsculas", async () => {
    render(<Vitrina productosIniciales={copia()} />);
    await userEvent.type(buscar(), "FANTA");
    expect(screen.getByText("Fanta 500ml")).toBeInTheDocument();
    expect(contador()).toHaveTextContent("Mostrando 1 de 10 productos");
  });

  test("buscar también mira la descripción", async () => {
    render(<Vitrina productosIniciales={copia()} />);
    await userEvent.type(buscar(), "chocolate");
    expect(contador()).toHaveTextContent("Mostrando 4 de 10 productos");
    ["Picaras", "Sublime", "Princesa", "Triángulo"].forEach((nombre) =>
      expect(screen.getByText(nombre)).toBeInTheDocument(),
    );
  });

  test("una búsqueda sin resultados muestra el mensaje de la tabla vacía", async () => {
    render(<Vitrina productosIniciales={copia()} />);
    await userEvent.type(buscar(), "pizza");
    expect(contador()).toHaveTextContent("Mostrando 0 de 10 productos");
    expect(screen.getByText("No hay productos para mostrar.")).toBeInTheDocument();
  });
});
