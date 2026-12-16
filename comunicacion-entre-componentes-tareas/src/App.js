// src/App.js
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros';
import Ordenar from './Ordenar';

function App() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState("Todas");
  const [orden, setOrden] = useState("asc");

  const agregarTarea = (texto) => {
    const ahora = Date.now();
    setTareas([
      ...tareas,
      { id: ahora, texto, completada: false, fecha: ahora },
    ]);
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, texto: nuevoTexto } : tarea
      )
    );
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const filtrarTareas = (nuevoFiltro) => {
    setFiltro(nuevoFiltro);
  };

  const ordenarTareas = (nuevoOrden) => {
    setOrden(nuevoOrden);
  };

  // 1) Filtrar
  let tareasMostradas = tareas;
  if (filtro === "Pendientes") {
    tareasMostradas = tareas.filter((tarea) => !tarea.completada);
  } else if (filtro === "Completadas") {
    tareasMostradas = tareas.filter((tarea) => tarea.completada);
  }

  // 2) Ordenar por fecha de creación
  tareasMostradas = [...tareasMostradas].sort((a, b) =>
    orden === "asc" ? a.fecha - b.fecha : b.fecha - a.fecha
  );

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h1 className="h3 mb-0">📝 Lista de Tareas</h1>
        </div>
        <div className="card-body">
          <TareaForm agregarTarea={agregarTarea} />

          <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
            <Filtros filtroActual={filtro} filtrarTareas={filtrarTareas} />
            <Ordenar ordenActual={orden} ordenarTareas={ordenarTareas} />
          </div>

          <ListaTareas
            tareas={tareasMostradas}
            eliminarTarea={eliminarTarea}
            editarTarea={editarTarea}
            toggleCompletada={toggleCompletada}
          />
        </div>
      </div>
    </div>
  );
}

export default App;