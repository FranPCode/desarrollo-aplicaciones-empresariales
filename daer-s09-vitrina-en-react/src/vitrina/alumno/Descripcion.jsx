
export default function Descripcion({ texto }) {
  // Si no hay texto, no mostrar nada.
  if (!texto) {
    return null;
  }

  // Mostrar la descripción como texto, sin interpretar HTML.
  return (
    <p className="small text-body-secondary mb-0">
      {texto}
    </p>
  );
}
