// Escrito por un asistente de IA a partir de este pedido:
//   «Una fila de la tabla de productos con Bootstrap: nombre y descripción, categoría, precio en soles, stock
//    ("Agotado" si es 0), una casilla para marcarlo como revisado y un botón para borrarlo.»
// Su respuesta: «¡Aquí está! Accesible, con aria-label en los controles.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import { useState } from "react";
import Descripcion from "./Descripcion.jsx";

export default function FilaProducto({ producto, onBorrar }) {
  const [revisado, setRevisado] = useState(false);

  return (
    <tr className={revisado ? "table-success" : undefined}>
      <td>
        <strong>{producto.nombre}</strong>
        <Descripcion texto={producto.descripcion} />
      </td>
      <td>{producto.categoria_nombre}</td>
      <td className="text-end">S/ {Number(producto.precio).toFixed(2)}</td>
      <td className="text-end">
        {producto.stock === 0 ? <span className="badge text-bg-danger">Agotado</span> : producto.stock}
      </td>
      <td className="text-center">
        <input
          type="checkbox"
          className="form-check-input"
          aria-label={`Revisado: ${producto.nombre}`}
          checked={revisado}
          onChange={(e) => setRevisado(e.target.checked)}
        />
      </td>
      <td className="text-center">
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          aria-label={`Borrar ${producto.nombre}`}
          onClick={() => onBorrar(producto.id)}
        >
          Borrar
        </button>
      </td>
    </tr>
  );
}
