// src/Tarea.js
import React, { useState } from 'react';

const MAX_CARACTERES = 50;

function Tarea({ tarea, fecha, onDelete, onEdit, completada, onToggleCompletada }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(tarea);
  const [error, setError] = useState("");

  const handleEditClick = () => {
    setEditedText(tarea);
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    if (editedText.trim() === "") {
      setError("La tarea no puede estar en blanco.");
      return;
    }

    if (editedText.trim().length > MAX_CARACTERES) {
      setError(
        "La tarea es demasiado larga. Máximo " + MAX_CARACTERES + " caracteres."
      );
      return;
    }

    onEdit(editedText.trim());
    setIsEditing(false);
    setError("");
  };

  return (
    <li className="list-group-item d-flex align-items-center gap-2">
      <input
        type="checkbox"
        className="form-check-input mt-0"
        checked={completada}
        onChange={onToggleCompletada}
      />

      {isEditing ? (
        <>
          <div className="flex-grow-1">
            <input
              type="text"
              className={"form-control" + (error !== "" ? " is-invalid" : "")}
              value={editedText}
              onChange={(e) => {
                setEditedText(e.target.value);
                setError("");
              }}
            />
            <div className="invalid-feedback">{error}</div>
          </div>
          <button className="btn btn-success btn-sm" onClick={handleSaveClick}>
            Guardar
          </button>
        </>
      ) : (
        <>
          <div className="flex-grow-1">
            <div
              className={completada ? "text-decoration-line-through text-muted" : ""}
            >
              {tarea}
            </div>
            <small className="text-muted">
              {new Date(fecha).toLocaleString()}
            </small>
          </div>
          <button className="btn btn-outline-warning btn-sm" onClick={handleEditClick}>
            Editar
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={onDelete}>
            Eliminar
          </button>
        </>
      )}
    </li>
  );
}

export default Tarea;