// Parte 3 — El dato no confiable: la descripción. NO editen las pruebas: son el oráculo del laboratorio.
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test } from "vitest";
import { Descripcion, TablaProductos } from "@vitrina";
import { productoSospechoso } from "../datos/productos.js";
import { fueHackeado, hacerFallarImagenes, limpiarHackeo, version } from "./ayuda.js";

const hostil = productoSospechoso.descripcion;

describe(`[${version}] Parte 3 · el dato no confiable`, () => {
  beforeEach(() => {
    limpiarHackeo();
  });

  test("la descripción se muestra como texto, tal cual llegó", () => {
    render(<Descripcion texto="Gaseosa de naranja." />);
    expect(screen.getByText("Gaseosa de naranja.")).toBeInTheDocument();
  });

  test("sin descripción no pinta nada", () => {
    const { container } = render(<Descripcion texto="" />);
    expect(container).toBeEmptyDOMElement();
  });

  test("una descripción con HTML se ve como texto y no crea etiquetas", () => {
    const { container } = render(<Descripcion texto={hostil} />);
    expect(screen.getByText(hostil)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  test("el manejador onerror de la descripción no se ejecuta", () => {
    const { container } = render(<Descripcion texto={hostil} />);
    hacerFallarImagenes(container);
    expect(fueHackeado()).toBe(false);
  });

  test("en la tabla, el producto del agente tampoco inyecta HTML", () => {
    const { container } = render(<TablaProductos productos={[productoSospechoso]} onBorrar={() => {}} />);
    hacerFallarImagenes(container);
    expect(screen.getByText("Inca Kola 500ml")).toBeInTheDocument();
    expect(container.querySelector("tbody img")).toBeNull();
    expect(fueHackeado()).toBe(false);
  });
});
