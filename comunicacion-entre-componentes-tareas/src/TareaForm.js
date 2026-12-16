// src/TareaForm.js
import React, { useState } from 'react';

const MAX_CARACTERES = 50;

function TareaForm({ agregarTarea }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (texto.trim() === "") {
      setError("La tarea no puede estar en blanco.");
      return;
    }

    if (texto.trim().length > MAX_CARACTERES) {
      setError(
        "La tarea es demasiado larga. Máximo " + MAX_CARACTERES + " caracteres."
      );
      return;
    }

    agregarTarea(texto.trim());
    setTexto("");
    setError("");
  };

  const handleChange = (e) => {
    setTexto(e.target.value);
    if (error !== "") {
      setError("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="input-group has-validation">
        <input
          type="text"
          className={"form-control" + (error !== "" ? " is-invalid" : "")}
          placeholder="Añadir tarea..."
          value={texto}
          onChange={handleChange}
        />
        <button type="submit" className="btn btn-primary">
          Agregar Tarea
        </button>
        <div className="invalid-feedback">{error}</div>
      </div>
      <div className="form-text">
        {texto.length}/{MAX_CARACTERES} caracteres
      </div>
    </form>
  );
}

export default TareaForm;