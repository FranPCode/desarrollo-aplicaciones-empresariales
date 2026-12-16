// src/ListaTareas.js
import React from 'react';
import Tarea from './Tarea';

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  if (tareas.length === 0) {
    return (
      <p className="text-center text-muted my-4">No hay tareas para mostrar.</p>
    );
  }

  return (
    <ul className="list-group">
      {tareas.map((tarea) => (
        <Tarea
          key={tarea.id}
          tarea={tarea.texto}
          completada={tarea.completada}
          fecha={tarea.fecha}
          onDelete={() => eliminarTarea(tarea.id)}
          onEdit={(nuevoTexto) => editarTarea(tarea.id, nuevoTexto)}
          onToggleCompletada={() => toggleCompletada(tarea.id)}
        />
      ))}
    </ul>
  );
}

export default ListaTareas;