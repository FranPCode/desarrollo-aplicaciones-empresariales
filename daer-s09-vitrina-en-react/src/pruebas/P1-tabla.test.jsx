// Parte 1 — La tabla: FilaProducto y TablaProductos. NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { TablaProductos } from "@vitrina";
import { productos } from "../datos/productos.js";
import { version, vigilarConsola } from "./ayuda.js";

const filasDelCuerpo = () => within(screen.getAllByRole("rowgroup")[1]).getAllByRole("row");

describe(`[${version}] Parte 1 · la tabla`, () => {
  let avisos;
  beforeEach(() => {
    avisos = vigilarConsola();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Va primero a propósito: React imprime cada tipo de aviso una sola vez por archivo.
  test("no produce avisos de React en la consola", () => {
    render(<TablaProductos productos={productos} onBorrar={() => {}} />);
    expect(avisos()).toEqual([]);
  });

  test("una fila por producto, con su nombre y su categoría", () => {
    render(<TablaProductos productos={productos} onBorrar={() => {}} />);
    const filas = filasDelCuerpo();
    expect(filas).toHaveLength(productos.length);
    expect(within(filas[0]).getByText("Fanta 500ml")).toBeInTheDocument();
    expect(within(filas[0]).getByText("Gaseosas")).toBeInTheDocument();
    expect(within(filas[9]).getByText("Triángulo")).toBeInTheDocument();
  });

  test("el precio va en soles y con dos decimales", () => {
    const lista = [
      { ...productos[0], precio: "1.5" },
      { ...productos[1], precio: "2.50" },
    ];
    render(<TablaProductos productos={lista} onBorrar={() => {}} />);
    const [fanta, coca] = filasDelCuerpo();
    expect(within(fanta).getByText("S/ 1.50")).toBeInTheDocument();
    expect(within(coca).getByText("S/ 2.50")).toBeInTheDocument();
  });

  test("con stock 0 dice «Agotado»; si no, muestra el número", () => {
    render(<TablaProductos productos={productos.slice(1, 3)} onBorrar={() => {}} />);
    const [coca, sevenUp] = filasDelCuerpo();
    expect(within(coca).getByText("4")).toBeInTheDocument();
    expect(within(sevenUp).getByText("Agotado")).toBeInTheDocument();
    expect(within(sevenUp).queryByText("0")).not.toBeInTheDocument();
  });

  test("el botón Borrar de cada fila avisa con el id de SU producto", async () => {
    const onBorrar = vi.fn();
    render(<TablaProductos productos={productos} onBorrar={onBorrar} />);
    await userEvent.click(screen.getByRole("button", { name: "Borrar Coca Cola 500ml" }));
    expect(onBorrar).toHaveBeenCalledWith(2);
    expect(onBorrar).toHaveBeenCalledTimes(1);
  });

  test("sin productos muestra un mensaje en lugar de una tabla vacía", () => {
    render(<TablaProductos productos={[]} onBorrar={() => {}} />);
    expect(screen.getByText("No hay productos para mostrar.")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  test("la marca «Revisado» sigue a su producto cuando se borra otra fila", async () => {
    // Un padre mínimo con estado, para no depender de la Vitrina de la Parte 2.
    function Padre() {
      const [lista, setLista] = useState(productos.slice(0, 3));
      return <TablaProductos productos={lista} onBorrar={(id) => setLista((l) => l.filter((p) => p.id !== id))} />;
    }
    render(<Padre />);
    await userEvent.click(screen.getByRole("checkbox", { name: "Revisado: Coca Cola 500ml" }));
    await userEvent.click(screen.getByRole("button", { name: "Borrar Fanta 500ml" }));

    expect(screen.getByRole("checkbox", { name: "Revisado: Coca Cola 500ml" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Revisado: 7up 500ml" })).not.toBeChecked();
  });
});
