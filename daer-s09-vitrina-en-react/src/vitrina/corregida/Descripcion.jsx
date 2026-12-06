export default function Descripcion({ texto }) {
  if (!texto) {
    return null;
  }

  return (
    <p className="small text-body-secondary mb-0">
      {texto}
    </p>
  );
}
