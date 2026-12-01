// Escrito por un asistente de IA a partir de este pedido:
//   «Las descripciones de los productos vienen con formato (negritas, saltos de línea) desde el proveedor.
//    Haz un componente Descripcion que las muestre bien.»
// Su respuesta: «¡Listo! Uso dangerouslySetInnerHTML para respetar el formato HTML original.»
//
// NO editen este archivo: para la Parte 4 cópienlo con `npm run corregida:iniciar`.

export default function Descripcion({ texto }) {
  if (!texto) return null;
  return <p className="small text-body-secondary mb-0" dangerouslySetInnerHTML={{ __html: texto }} />;
}
