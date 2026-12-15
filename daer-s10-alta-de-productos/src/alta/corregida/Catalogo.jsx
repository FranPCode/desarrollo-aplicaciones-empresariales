// Versión corregida de Catalogo.jsx (arreglo 1: el useEffect pide la lista una sola vez).
import { useEffect, useState } from "react";
import { listarProductos } from "./api.js";
import FormularioAlta from "./FormularioAlta.jsx";
import TablaProductos from "./TablaProductos.jsx";

export default function Catalogo({ llave }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    listarProductos()
      .then((lista) => {
        setProductos(lista);
        setCargando(false);
      })
      .catch(() => {
        setError(true);
        setCargando(false);
      });
  }, []);

  function agregar(nuevo) {
    setProductos((previos) => [...previos, nuevo]);
  }

  return (
    <section aria-labelledby="titulo-catalogo" className="mb-4">
      <h2 id="titulo-catalogo" className="h4">Catálogo</h2>
      {cargando && <p className="text-body-secondary">Cargando productos…</p>}
      {error && <p className="alert alert-danger">No se pudo cargar el catálogo. ¿Está encendida la API?</p>}
      {!cargando && !error && <TablaProductos productos={productos} />}
      <FormularioAlta llave={llave} onCreado={agregar} />
    </section>
  );
}