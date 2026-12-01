// Escrito por un asistente de IA a partir de este pedido:
//   «La tabla de productos con Bootstrap, una FilaProducto por producto. Si no hay productos, un mensaje.»
// Su respuesta: «¡Hecho! Le puse key a cada fila para que React no muestre el aviso de la consola.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

import FilaProducto from "./FilaProducto.jsx";

export default function TablaProductos({ productos, onBorrar }) {
  if (productos.length === 0) {
    return <p className="alert alert-secondary">No hay productos para mostrar.</p>;
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead className="table-dark">
        <tr>
          <th scope="col">Producto</th>
          <th scope="col">Categoría</th>
          <th scope="col" className="text-end">Precio</th>
          <th scope="col" className="text-end">Stock</th>
          <th scope="col" className="text-center">Revisado</th>
          <th scope="col" className="text-center">Acción</th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto, index) => (
          <FilaProducto key={index} producto={producto} onBorrar={onBorrar} />
        ))}
      </tbody>
    </table>
  );
}
