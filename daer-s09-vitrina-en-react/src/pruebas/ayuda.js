// Utilidades de las pruebas. NO editen las pruebas: son el oráculo del laboratorio.
import { format } from "node:util";
import { vi } from "vitest";

export const version = import.meta.env.VITRINA_VERSION;

// Espía console.error para leer los avisos que React imprime en desarrollo (una lista sin key, etc.).
export function vigilarConsola() {
  const espia = vi.spyOn(console, "error").mockImplementation(() => {});
  return () => espia.mock.calls.map((args) => format(...args).split("\n")[0]);
}

// Un navegador dispara «error» en un <img> que no puede cargar, y eso ejecuta su onerror.
// jsdom no descarga imágenes: las pruebas disparan el evento a mano.
export function hacerFallarImagenes(contenedor) {
  contenedor.querySelectorAll("img").forEach((img) => img.dispatchEvent(new Event("error")));
}

// El window de la página: los manejadores en línea (onerror="window.hackeado = true") corren en el window de
// jsdom, que vitest expone como jsdom.window (el window global de la prueba es otro objeto).
const ventana = () => globalThis.jsdom?.window ?? window;
export const fueHackeado = () => Boolean(ventana().hackeado);
export const limpiarHackeo = () => {
  delete ventana().hackeado;
  ventana().alert = () => {};
};
