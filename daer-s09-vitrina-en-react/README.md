# Lab extra S09 — La vitrina en React: estado que no se rompe y datos que no se ejecutan

En la S08 la tienda tuvo una **API REST** con llave. Esta semana sus productos llegan a la pantalla: una **vitrina en
React** con Bootstrap, una tabla, un buscador y un botón para borrar. Lo que la API dejó pasar ahora se **pinta**, y
en la pantalla también hay frontera:
- **el estado** no se modifica en su lugar;
- **la key** de cada fila es la de su producto;
- **un texto de terceros** se muestra como texto, nunca como HTML.

1. **Parte 1:** la tabla. `FilaProducto` y `TablaProductos`: formato, «Agotado», casilla «Revisado» y la key.
2. **Parte 2:** el estado. `Vitrina`: borrar sin modificar el estado, buscador controlado y contador.
3. **Parte 3:** el dato no confiable. `Descripcion`: la descripción que escribió un agente, como texto.
4. **Parte 4:** el duelo. Las mismas pruebas contra una vitrina que escribió una IA, con cuatro fallos.

La guía de laboratorio tiene el paso a paso. Se trabaja **en pareja**, en un solo repositorio.

## Empezar

Un integrante copia este repositorio con **Use this template** y agrega al otro como colaborador. Hace falta
**Node.js 20 o superior** (`node -v`).

```powershell
npm install              # React 19, Vite, Bootstrap 5 y las herramientas de pruebas
npm run dev              # la vitrina en http://localhost:5173 (su versión)
npm run duelo            # casi todo en rojo: es lo esperado
```

## Los datos

`src/datos/productos.js` son los **diez productos de la API de la semana 8**, tal como los devuelve
`GET /api/productos/`: mismos ids, el precio como texto y **sin el costo**. En la semana 12 la vitrina los pedirá a la
API con `fetch`; por ahora están copiados.

Con **`?sospechoso`** en la dirección (http://localhost:5173/?sospechoso) se agrega un producto 11, la Inca Kola que
dio de alta un agente. Su descripción viene copiada de la web de un proveedor y trae HTML.

## El duelo

Hay cuatro versiones de los mismos cuatro componentes. `vite.config.js` elige la carpeta según el modo:

```text
src/vitrina/alumno/      la suya: Partes 1 a 3                          npm run duelo        npm run dev
src/vitrina/ia/          la que escribió un asistente de IA: NO se edita  npm run duelo:ia     npm run dev:ia
src/vitrina/corregida/   su copia de la IA, corregida (Parte 4)          npm run duelo:corregida  npm run dev:corregida
```

```powershell
npm run duelo:ia -- --detalle     # el primer error de cada prueba en rojo
npm run corregida:iniciar         # copia src/vitrina/ia/ a src/vitrina/corregida/
```

**Las pruebas (`src/pruebas/`) no se modifican**: son el oráculo del laboratorio.

## Estructura

```text
src/datos/productos.js     los productos de la API de la S08 (y el sospechoso)
src/App.jsx                la página: elige la versión y monta la Vitrina
src/vitrina/alumno/        SU versión: FilaProducto, TablaProductos, Vitrina y Descripcion
src/vitrina/ia/            la versión de la IA (Parte 4): no se edita
src/pruebas/               las pruebas, una por parte (P1, P2, P3): no se editan
scripts/duelo.mjs          corre las pruebas contra una versión y resume por parte
scripts/iniciar-corregida.mjs
```
