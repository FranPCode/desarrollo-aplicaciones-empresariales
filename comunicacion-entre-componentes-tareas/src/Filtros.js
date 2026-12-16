// src/Filtros.js
import React from 'react';

function Filtros({ filtroActual, filtrarTareas }) {
  const opciones = ["Todas", "Pendientes", "Completadas"];

  return (
    <div className="btn-group" role="group">
      {opciones.map((opcion) => (
        <button
          key={opcion}
          type="button"
          className={
            "btn btn-sm " +
            (filtroActual === opcion ? "btn-primary" : "btn-outline-primary")
          }
          onClick={() => filtrarTareas(opcion)}
        >
          {opcion}
        </button>
      ))}
    </div>
  );
}

export default Filtros;