// Los diez productos de la tienda, tal como los devuelve GET /api/productos/ del laboratorio de la semana 8
// (mismos ids, mismos nombres, el precio como texto con dos decimales y SIN el costo, que es interno).
// En la semana 12 la vitrina los pedirá a la API con fetch; por ahora están copiados aquí.
export const productos = [
  { id: 1, nombre: "Fanta 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.80", stock: 10, descripcion: "Gaseosa de naranja." },
  { id: 2, nombre: "Coca Cola 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "2.50", stock: 4, descripcion: "Gaseosa cola clásica." },
  { id: 3, nombre: "7up 500ml", categoria: 3, categoria_nombre: "Gaseosas", precio: "1.70", stock: 0, descripcion: "Lima-limón, sin cafeína." },
  { id: 4, nombre: "Picaras", categoria: 2, categoria_nombre: "Galletas", precio: "1.00", stock: 12, descripcion: "Galleta con relleno de chocolate." },
  { id: 5, nombre: "Coronita Fresa", categoria: 2, categoria_nombre: "Galletas", precio: "0.70", stock: 3, descripcion: "Galleta con crema de fresa." },
  { id: 6, nombre: "Cheetos", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 12, descripcion: "Snack de maíz con queso." },
  { id: 7, nombre: "Chizito", categoria: 4, categoria_nombre: "Snacks", precio: "1.00", stock: 2, descripcion: "Snack de maíz, el de siempre." },
  { id: 8, nombre: "Sublime", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 8, descripcion: "Chocolate con maní." },
  { id: 9, nombre: "Princesa", categoria: 1, categoria_nombre: "Chocolates", precio: "1.50", stock: 6, descripcion: "Chocolate con galleta." },
  { id: 10, nombre: "Triángulo", categoria: 1, categoria_nombre: "Chocolates", precio: "1.20", stock: 1, descripcion: "Chocolate relleno de maní." },
];

// Un producto que dio de alta un agente de IA con una descripción copiada de la web de un proveedor.
// La descripción trae HTML con un manejador onerror: si la vitrina la inserta como HTML, el navegador lo ejecuta.
// En la vitrina solo aparece con ?sospechoso en la dirección (http://localhost:5173/?sospechoso).
export const productoSospechoso = {
  id: 11,
  nombre: "Inca Kola 500ml",
  categoria: 3,
  categoria_nombre: "Gaseosas",
  precio: "2.20",
  stock: 12,
  descripcion: 'Gaseosa amarilla. <img src="x" onerror="window.hackeado = true; alert(\'Este texto se ejecutó como código\')">',
};
