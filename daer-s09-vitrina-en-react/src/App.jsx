import { Vitrina } from "@vitrina";
import { productoSospechoso, productos } from "./datos/productos.js";

// La versión que se ve la elige el modo de Vite: `npm run dev` (la suya), `npm run dev:ia`, `npm run dev:corregida`.
// Con ?sospechoso en la dirección se agrega el producto que dio de alta un agente, con su descripción hostil.
const conSospechoso = new URLSearchParams(window.location.search).has("sospechoso");
const iniciales = conSospechoso ? [...productos, productoSospechoso] : productos;

export default function App() {
  return (
    <main className="container py-4">
      <header className="mb-4">
        <h1 className="h3">Tienda · vitrina en React</h1>
        <p className="text-body-secondary mb-0">
          Versión: <code>{import.meta.env.VITRINA_VERSION}</code>
          {conSospechoso && " · con el producto del agente"}
        </p>
      </header>
      <Vitrina productosIniciales={iniciales} />
    </main>
  );
}
