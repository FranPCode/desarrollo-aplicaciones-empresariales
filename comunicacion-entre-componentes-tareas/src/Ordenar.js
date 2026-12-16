// src/Ordenar.js
import React from 'react';

function Ordenar({ ordenActual, ordenarTareas }) {
    return (
        <div className="btn-group" role="group">
            <button
                type="button"
                className={
                    "btn btn-sm " +
                    (ordenActual === "asc" ? "btn-secondary" : "btn-outline-secondary")
                }
                onClick={() => ordenarTareas("asc")}
            >
                ⬆ Más antiguas
            </button>
            <button
                type="button"
                className={
                    "btn btn-sm " +
                    (ordenActual === "desc" ? "btn-secondary" : "btn-outline-secondary")
                }
                onClick={() => ordenarTareas("desc")}
            >
                ⬇ Más recientes
            </button>
        </div>
    );
}

export default Ordenar;