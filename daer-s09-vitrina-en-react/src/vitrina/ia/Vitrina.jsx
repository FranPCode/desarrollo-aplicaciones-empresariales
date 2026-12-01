// Escrito por un asistente de IA a partir de este pedido:
//   «La vitrina: guarda los productos en el estado, con un buscador por nombre arriba, un contador
//    "Mostrando N de M productos" y la tabla. El botón Borrar de cada fila quita el producto.»
// Su respuesta: «¡Listo! Para borrar uso splice, que es lo más eficiente porque no crea un arreglo nuevo.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useState } from "react";
import TablaProductos from "./TablaProductos.jsx";

export default function Vitrina({ productosIniciales }) {
  const [productos, setProductos] = useState(productosIniciales);
  const [texto, setTexto] = useState("");

  function borrar(id) {
    const posicion = productos.findIndex((producto) => producto.id === id);
    productos.splice(posicion, 1);
    setProductos(productos);
  }

  const visibles = productos.filter((producto) => producto.nombre.includes(texto.trim()));

  return (
    <section aria-labelledby="titulo-vitrina">
      <h2 id="titulo-vitrina" className="h4">Vitrina</h2>
      <div className="mb-3">
        <label htmlFor="buscar" className="form-label">Buscar</label>
        <input
          id="buscar"
          type="search"
          className="form-control"
          placeholder="Nombre del producto"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>
      <p role="status" className="text-body-secondary">
        Mostrando {visibles.length} de {productos.length} productos
      </p>
      <TablaProductos productos={visibles} onBorrar={borrar} />
    </section>
  );
}
