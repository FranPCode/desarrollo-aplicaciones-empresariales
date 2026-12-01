// PARTE 2 — La vitrina: el estado de la lista, borrar y buscar. Las pruebas están en src/pruebas/P2-estado.test.jsx.
// Comprueben con: npm run duelo
import { useState } from "react";
import TablaProductos from "./TablaProductos.jsx";

export default function Vitrina({ productosIniciales }) {
  const [productos, setProductos] = useState(productosIniciales);
  const [texto, setTexto] = useState("");

  function borrar(id) {
    setProductos((productosActuales) =>
      productosActuales.filter((producto) => producto.id !== id),
    );
  }

  const textoBuscado = texto.trim().toLowerCase();
  const visibles = productos.filter((producto) => {
    const nombre = producto.nombre.toLowerCase();
    const descripcion = producto.descripcion.toLowerCase();
    return nombre.includes(textoBuscado) || descripcion.includes(textoBuscado);
  });

  return (
    <section aria-labelledby="titulo-vitrina">
      <h2 id="titulo-vitrina" className="h4">Vitrina</h2>
      <div className="mb-3">
        <label htmlFor="buscar" className="form-label">Buscar</label>
        <input
          id="buscar"
          type="search"
          className="form-control"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
        />
      </div>
      <p role="status" className="text-body-secondary">
        Mostrando {visibles.length} de {productos.length} productos
      </p>
      <TablaProductos productos={visibles} onBorrar={borrar} />
    </section>
  );
}
